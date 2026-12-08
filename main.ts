// One Packet, One Genius Upgrade — make.fun bounty entry.
// Writes a single-sentence instant-noodle upgrade (1-180 chars) to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Blister sliced scallions in smoking oil until their edges blacken, then pour the smoky green oil hissing over the noodles until every strand gleams.";

export function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > 180) {
    throw new Error(
      `Entry must be 1-180 characters, got ${entry.length}.`
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace only.");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters.");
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
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length}-character entry to ${outPath}`);
