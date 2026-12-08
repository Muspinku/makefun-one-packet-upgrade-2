// One Packet, One Genius Upgrade — make.fun bounty entry.
// Writes a single-sentence instant-noodle upgrade (1-180 chars) to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Blister sliced scallions in smoking oil until their edges blacken, then pour the smoky green oil hissing over the noodles until every strand gleams.";

// Maximum allowed entry length, per the bounty rulebook (1-180 characters).
export const ENTRY_CAP = 180;

export function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > ENTRY_CAP) {
    throw new Error(
      `Entry must be 1-${ENTRY_CAP} characters, got ${entry.length}.`
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace only.");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (!/[A-Za-z]/.test(entry)) {
    throw new Error("Entry must contain at least one letter.");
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
    throw new Error("Round-trip check failed: entry.txt content differs.");
  }
  if (Buffer.byteLength(roundTrip, "utf8") !== Buffer.byteLength(entry, "utf8")) {
    throw new Error("Round-trip check failed: entry.txt byte length differs.");
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length}-character entry to ${outPath}`);
