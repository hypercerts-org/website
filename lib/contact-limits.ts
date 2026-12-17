import { createHash, createHmac } from "node:crypto";
import { isIPv4, isIPv6 } from "node:net";
import type { Redis } from "@upstash/redis";

/* The limits on the contact form's confirmation mail (see the README,
   "Environment"). Anyone can type any address, so these decide when the
   visitor gets a confirmation; the team gets every message regardless. */

const DAY = 24 * 60 * 60;
/* A real visitor sends one message, maybe two; a household or an office
   behind one address a few more. */
export const CONFIRMATIONS_PER_CLIENT = 5;
/* A domain that isn't a public mailbox provider is usually one person or one
   organization, and can deliver every address to one inbox. */
export const CONFIRMATIONS_PER_DOMAIN = 3;

/* One mailbox has many spellings: letter case, "+tag" subaddresses, and
   dots in Gmail addresses. Fold them, so the one-confirmation-per-mailbox
   limit can't be dodged by respelling the address. Used only for that
   limit; mail still goes to the address as typed. */
export function mailboxKey(email: string) {
  const [rawLocal, rawDomain] = email.toLowerCase().split("@");
  const domain = rawDomain === "googlemail.com" ? "gmail.com" : rawDomain;
  let local = rawLocal.split("+")[0];
  if (domain === "gmail.com") local = local.replaceAll(".", "");
  return createHash("sha256").update(`${local}@${domain}`).digest("hex");
}

/* Public mailbox providers where every address is its own account, and the
   only other spellings of an address are the ones mailboxKey folds. Their
   users don't share the domain limit. Any other domain does, since a
   catch-all can deliver every address at it to one inbox. A provider with
   more alias schemes (dots or other domains for one account, subdomain
   addressing) stays off this list. */
const MAILBOX_PROVIDERS = new Set([
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "yahoo.com",
  "icloud.com",
  "aol.com",
]);

/* Second-level labels that are public suffixes under a country code, as in
   co.uk, com.au, ac.jp or gov.br. */
const COUNTRY_SECOND_LEVEL = new Set([
  "ac", "co", "com", "edu", "go", "gob", "gov", "govt", "ltd", "me", "mil",
  "ne", "net", "nhs", "nic", "or", "org", "plc", "sch",
]);

/* The domain someone registers: the last two labels, or the last three
   under a country code's public second level (example.co.uk). An
   approximation of the Public Suffix List, without the dependency: a
   suffix it doesn't know makes a bucket wider than one registrant, which
   only makes the limit stricter there. */
export function registrableDomain(domain: string) {
  const labels = domain.toLowerCase().split(".");
  const n = labels.length;
  const underCountry =
    n >= 3 && labels[n - 1].length === 2 && COUNTRY_SECOND_LEVEL.has(labels[n - 2]);
  return labels.slice(underCountry ? -3 : -2).join(".");
}

/* What the domain limit counts an address against, or null for a public
   mailbox provider. Catch-all addresses (a1@, a2@victim.example) and
   subdomain addressing (x@user.fastmail.com, x@any.victim.example) all
   land on one registrable domain. */
export function recipientDomainKey(email: string) {
  const domain = email.slice(email.lastIndexOf("@") + 1).toLowerCase();
  return MAILBOX_PROVIDERS.has(domain) ? null : registrableDomain(domain);
}

/* What the client limit counts a request against: an IPv4 address, or the
   /64 network of an IPv6 address, since one subscriber usually holds a
   whole /64. Anything else, including a missing address, shares one
   bucket, so a request can't skip the limit by hiding its address. */
export function clientKey(ip: string | null | undefined) {
  const address = (ip ?? "").trim().toLowerCase().split("%")[0];
  if (isIPv4(address)) return address;
  if (!isIPv6(address)) return "unknown";
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(address);
  if (mapped) return mapped[1];

  const [head, tail] = address.split("::");
  const groups = (part?: string) => (part ? part.split(":") : []);
  // An embedded IPv4 address (only ever at the end) fills two groups.
  const width = (part?: string) =>
    groups(part).reduce((sum, group) => sum + (group.includes(".") ? 2 : 1), 0);
  const expanded =
    tail === undefined
      ? groups(head)
      : [
          ...groups(head),
          ...Array<string>(8 - width(head) - width(tail)).fill("0"),
          ...groups(tail),
        ];
  const prefix = expanded
    .slice(0, 4)
    .map((group) => parseInt(group, 16).toString(16))
    .join(":");
  return `${prefix}::/64`;
}

export type ConfirmationLimit = {
  name: string;
  key: string;
  max: number;
  seconds: number;
};

/* The limits one confirmation counts against, narrowest first. The client
   and domain go into Redis only as an HMAC under a server secret, never as
   they are. */
export function confirmationLimits({
  email,
  ip,
  secret,
  env,
  day,
  dailyCap,
}: {
  email: string;
  ip: string | null | undefined;
  secret: string;
  env: string;
  day: string;
  dailyCap: number;
}): ConfirmationLimit[] {
  const hidden = (value: string) =>
    createHmac("sha256", secret).update(value).digest("hex");
  const prefix = `contact:confirmations:${env}`;
  const domain = recipientDomainKey(email);
  return [
    {
      name: "per-client",
      key: `${prefix}:client:${hidden(clientKey(ip))}`,
      max: CONFIRMATIONS_PER_CLIENT,
      seconds: DAY,
    },
    ...(domain
      ? [
          {
            name: "per-domain",
            key: `${prefix}:domain:${hidden(domain)}`,
            max: CONFIRMATIONS_PER_DOMAIN,
            seconds: DAY,
          },
        ]
      : []),
    // One number per UTC day, holding nothing about senders.
    { name: "daily", key: `${prefix}:${day}`, max: dailyCap, seconds: 2 * DAY },
  ];
}

/* Counts one confirmation against each limit in turn, and returns the name
   of the first one that is full, or null if none is. It stops there, so a
   request one limit refuses doesn't use up the next. Each count is one
   transaction: SET NX EX creates the counter with its expiry, INCR counts.
   The window starts at the first count, is never extended, and a counter
   can't be left without an expiry. */
export async function firstLimitReached(
  redis: Pick<Redis, "multi">,
  limits: ConfirmationLimit[],
) {
  for (const { name, key, max, seconds } of limits) {
    const [, count] = await redis
      .multi()
      .set(key, 0, { nx: true, ex: seconds })
      .incr(key)
      .exec();
    if (count > max) return name;
  }
  return null;
}
