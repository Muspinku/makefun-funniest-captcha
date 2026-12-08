// make.fun bounty: Funniest CAPTCHA One-Liner
// https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The program writes the entry — a single line, max 200 characters, spoken
// by a suspicious, falsely polite CAPTCHA — to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I know you're human — that's the problem: only humans fail this test and then get angry at me for noticing.";

export function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
  }
  if (entry.trim() !== entry) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/[A-Za-z]/.test(entry)) {
    throw new Error("entry must contain at least one letter");
  }
}

export function writeEntry(entry: string): string {
  validateEntry(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== entry) {
    throw new Error("round-trip check failed: entry.txt does not match ENTRY");
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
