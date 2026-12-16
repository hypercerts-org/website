import type { DocumentSlug, DocumentText } from "@/lib/documents";
import technicalOnePager20261209 from "@/lib/documents/technical-one-pager-2026-12-09";
import twoPager20261208 from "@/lib/documents/two-pager-2026-12-08";

/* The text version of each document's current version, by slug and key.
   lib/documents.ts can't import these (lib/documents.test.mjs loads the
   text files by path), so a new version is added here too. Older texts stay
   in lib/documents/ for the test. */
const texts: Record<string, DocumentText> = {
  "two-pager/2026-12-08": twoPager20261208,
  "technical-one-pager/2026-12-09": technicalOnePager20261209,
};

export function textFor(slug: DocumentSlug, key: string): DocumentText {
  const text = texts[`${slug}/${key}`];
  if (!text) throw new Error(`No text for ${slug} ${key}: add it to components/documents/texts.ts`);
  return text;
}
