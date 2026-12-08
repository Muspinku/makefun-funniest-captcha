// make.fun bounty: Funniest CAPTCHA One-Liner
// https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The program writes the entry — a single line, max 200 characters, spoken
// by a suspicious, falsely polite CAPTCHA — to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY_CAP = 200;

export const ENTRY =
  "I know you're human — that's the problem: only humans fail this test and then get angry at me for noticing.";

export function validateEntry(entry: string): void {
  if (entry.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (entry.length > ENTRY_CAP) {
    throw new Error(`entry must be at most ${ENTRY_CAP} characters, got ${entry.length}`);
  }
  if (entry.trim() !== entry) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Reject invisible control characters (other than the line breaks above).
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(entry)) {
    throw new Error("entry must not contain control characters");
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
  // Read back once as raw bytes: the string check proves the content
  // matches, the length check proves no trailing newline or extra bytes.
  const written = readFileSync(outPath);
  if (written.toString("utf8") !== entry) {
    throw new Error("round-trip check failed: entry.txt does not match ENTRY");
  }
  const expectedBytes = Buffer.byteLength(entry, "utf8");
  if (written.length !== expectedBytes) {
    throw new Error(
      `byte-length check failed: expected ${expectedBytes} bytes, got ${written.length}`,
    );
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
