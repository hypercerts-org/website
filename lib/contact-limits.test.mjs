import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CONFIRMATIONS_PER_CLIENT,
  CONFIRMATIONS_PER_DOMAIN,
  clientKey,
  confirmationLimits,
  firstLimitReached,
  mailboxKey,
  recipientDomainKey,
  registrableDomain,
} from "./contact-limits.ts";

/* An in-memory stand-in for the few Redis commands the limits use, with
   Redis's semantics: SET NX skips an existing key, EX sets its expiry,
   INCR keeps the expiry, and an expired key is gone. A transaction runs
   its commands together. */
function fakeRedis() {
  let now = 0;
  const store = new Map();
  const transactions = [];
  const live = (key) => {
    const entry = store.get(key);
    if (entry?.expiresAt !== undefined && entry.expiresAt <= now) store.delete(key);
    return store.get(key);
  };
  return {
    transactions,
    advance: (seconds) => (now += seconds * 1000),
    count: (key) => live(key)?.value ?? 0,
    ttl: (key) => {
      const entry = live(key);
      return entry?.expiresAt === undefined ? -1 : (entry.expiresAt - now) / 1000;
    },
    multi() {
      const commands = [];
      const tx = {
        set: (key, value, opts) => (commands.push(["set", key, value, opts]), tx),
        incr: (key) => (commands.push(["incr", key]), tx),
        async exec() {
          transactions.push(commands.map(([name, key, , opts]) => (opts ? [name, key, opts] : [name, key])));
          return commands.map(([name, key, value, opts]) => {
            if (name === "set") {
              if (opts?.nx && live(key)) return null;
              store.set(key, { value, expiresAt: opts?.ex ? now + opts.ex * 1000 : undefined });
              return "OK";
            }
            const entry = live(key) ?? { value: 0 };
            entry.value += 1;
            store.set(key, entry);
            return entry.value;
          });
        },
      };
      return tx;
    },
  };
}

const DAY = 24 * 60 * 60;
const base = { secret: "test-secret", env: "production", day: "2026-12-17", dailyCap: 100 };
const limitsFor = (email, ip, overrides = {}) =>
  confirmationLimits({ ...base, email, ip, ...overrides });

test("one mailbox's spellings share a key; different mailboxes don't", () => {
  assert.equal(mailboxKey("Alice@Example.com"), mailboxKey("alice+news@example.com"));
  assert.equal(mailboxKey("a.l.i.c.e@gmail.com"), mailboxKey("alice+x@googlemail.com"));
  // Dots count outside Gmail.
  assert.notEqual(mailboxKey("a.lice@outlook.com"), mailboxKey("alice@outlook.com"));
  assert.notEqual(mailboxKey("a1@victim.example"), mailboxKey("a2@victim.example"));
});

test("the registrable domain: two labels, or three under a country's second level", () => {
  assert.equal(registrableDomain("example.com"), "example.com");
  assert.equal(registrableDomain("mail.eu.Example.com"), "example.com");
  assert.equal(registrableDomain("user.fastmail.com"), "fastmail.com");
  assert.equal(registrableDomain("example.co.uk"), "example.co.uk");
  assert.equal(registrableDomain("dept.ox.ac.uk"), "ox.ac.uk");
  assert.equal(registrableDomain("team.example.com.au"), "example.com.au");
  assert.equal(registrableDomain("mail.example.co"), "example.co");
  assert.equal(registrableDomain("proton.me"), "proton.me");
});

test("a catch-all domain and subdomain addressing count as one domain", () => {
  assert.equal(recipientDomainKey("a1@victim.example"), "victim.example");
  assert.equal(recipientDomainKey("a2@Victim.Example"), "victim.example");
  assert.equal(recipientDomainKey("x@any.victim.example"), "victim.example");
  assert.equal(recipientDomainKey("x@user.fastmail.com"), "fastmail.com");
  assert.equal(recipientDomainKey("y@fastmail.com"), "fastmail.com");
  assert.equal(recipientDomainKey("bob@example.co.uk"), "example.co.uk");
  // Two companies under co.uk are two domains.
  assert.notEqual(recipientDomainKey("bob@one.co.uk"), recipientDomainKey("bob@two.co.uk"));
});

test("public mailbox providers aren't limited by domain", () => {
  assert.equal(recipientDomainKey("alice@gmail.com"), null);
  assert.equal(recipientDomainKey("Alice@GMAIL.com"), null);
  assert.equal(recipientDomainKey("alice@outlook.com"), null);
  // Only the provider's own domain: a subdomain is limited like any other.
  assert.equal(recipientDomainKey("alice@x.gmail.com"), "gmail.com");
});

test("a client is its IPv4 address, or its IPv6 /64", () => {
  assert.equal(clientKey("203.0.113.7"), "203.0.113.7");
  assert.equal(clientKey(" 203.0.113.7 "), "203.0.113.7");
  assert.equal(clientKey("::ffff:203.0.113.7"), "203.0.113.7");
  assert.equal(clientKey("2001:db8:abcd:12::1"), "2001:db8:abcd:12::/64");
  assert.equal(
    clientKey("2001:0DB8:ABCD:0012:ffff:ffff:ffff:ffff"),
    clientKey("2001:db8:abcd:12::1"),
  );
  assert.notEqual(clientKey("2001:db8:abcd:13::1"), clientKey("2001:db8:abcd:12::1"));
  assert.equal(clientKey("2001:db8::1"), "2001:db8:0:0::/64");
  assert.equal(clientKey("2001:db8:1:2::203.0.113.7"), "2001:db8:1:2::/64");
  assert.equal(clientKey("::1"), "0:0:0:0::/64");
  assert.equal(clientKey("fe80::1%eth0"), "fe80:0:0:0::/64");
  // No usable address: one shared bucket, not a free pass.
  assert.equal(clientKey(null), "unknown");
  assert.equal(clientKey(""), "unknown");
  assert.equal(clientKey("not-an-ip"), "unknown");
});

test("the limits, narrowest first, with the client and domain hidden", () => {
  const limits = limitsFor("a1@victim.example", "203.0.113.7");
  assert.deepEqual(
    limits.map(({ name, max, seconds }) => [name, max, seconds]),
    [
      ["per-client", CONFIRMATIONS_PER_CLIENT, DAY],
      ["per-domain", CONFIRMATIONS_PER_DOMAIN, DAY],
      ["daily", 100, 2 * DAY],
    ],
  );
  // The daily counter's key is the one it has always had.
  assert.equal(limits[2].key, "contact:confirmations:production:2026-12-17");
  for (const { key } of limits) {
    assert.ok(!key.includes("203.0.113"), key);
    assert.ok(!key.includes("victim"), key);
  }
  // Same domain, same counter; another secret, another key.
  assert.equal(limitsFor("a2@victim.example", "198.51.100.1")[1].key, limits[1].key);
  assert.notEqual(limitsFor("a1@victim.example", "203.0.113.7", { secret: "other" })[1].key, limits[1].key);
  // A public provider has no domain limit.
  assert.deepEqual(
    limitsFor("alice@gmail.com", "203.0.113.7").map(({ name }) => name),
    ["per-client", "daily"],
  );
});

test("a catch-all domain gets three confirmations a day, from any number of clients", async () => {
  const redis = fakeRedis();
  const results = [];
  for (let n = 1; n <= 6; n++) {
    results.push(await firstLimitReached(redis, limitsFor(`a${n}@victim.example`, `198.51.100.${n}`)));
  }
  assert.deepEqual(results, [null, null, null, "per-domain", "per-domain", "per-domain"]);
  // Refused requests didn't use up the site's daily cap.
  assert.equal(redis.count("contact:confirmations:production:2026-12-17"), 3);
});

test("one client gets five confirmations a day, to any number of domains", async () => {
  const redis = fakeRedis();
  const results = [];
  for (let n = 1; n <= 7; n++) {
    results.push(await firstLimitReached(redis, limitsFor(`me@site${n}.example`, "2001:db8::1")));
  }
  assert.deepEqual(results, [null, null, null, null, null, "per-client", "per-client"]);
  // Another address in the same /64 is the same client.
  assert.equal(await firstLimitReached(redis, limitsFor("me@other.example", "2001:db8::ffff")), "per-client");
  // The domains it was refused for weren't counted.
  const [, refusedDomain] = limitsFor("me@site6.example", "2001:db8::1");
  assert.equal(redis.count(refusedDomain.key), 0);
  // A different client still gets one.
  assert.equal(await firstLimitReached(redis, limitsFor("me@site6.example", "203.0.113.7")), null);
});

test("the daily cap still holds across clients and domains", async () => {
  const redis = fakeRedis();
  const results = [];
  for (let n = 1; n <= 4; n++) {
    results.push(
      await firstLimitReached(redis, limitsFor(`me@site${n}.example`, `198.51.100.${n}`, { dailyCap: 2 })),
    );
  }
  assert.deepEqual(results, [null, null, "daily", "daily"]);
});

test("a window lasts 24 hours from its first count, and later counts don't extend it", async () => {
  const redis = fakeRedis();
  const limits = () => limitsFor("a@victim.example", "203.0.113.7");
  const [client, domain] = limits();
  for (let n = 0; n < CONFIRMATIONS_PER_DOMAIN; n++) {
    assert.equal(await firstLimitReached(redis, limits()), null);
    redis.advance(60 * 60);
  }
  assert.equal(await firstLimitReached(redis, limits()), "per-domain");
  // The expiry was set by the first count only.
  assert.equal(redis.ttl(domain.key), DAY - 3 * 60 * 60);
  assert.equal(redis.ttl(client.key), DAY - 3 * 60 * 60);
  redis.advance(DAY - 3 * 60 * 60);
  assert.equal(await firstLimitReached(redis, limits()), null);
  assert.equal(redis.count(domain.key), 1);
});

test("each count is one transaction that sets the expiry with the counter", async () => {
  const redis = fakeRedis();
  const limits = limitsFor("a@victim.example", "203.0.113.7");
  await firstLimitReached(redis, limits);
  assert.deepEqual(
    redis.transactions,
    limits.map(({ key, seconds }) => [
      ["set", key, { nx: true, ex: seconds }],
      ["incr", key],
    ]),
  );
});
