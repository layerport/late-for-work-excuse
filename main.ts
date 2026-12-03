// One Line Only: The Late-for-Work Excuse Contest
// Entry program: writes a single funny excuse for being late to work
// to /output/entry.txt — one line, no trailing newline, deterministic.
//
// The excuse: said straight-faced to a manager holding the office door
// open. The twist is an absurd escalation — trapped in the lift with a
// barbershop quartet that will not let its audience leave mid-song.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Sorry I'm late \u2014 the office lift stopped between floors with a barbershop quartet, and they kept me for the encore.";

// The gate allows 1 to 120 characters; keep the entry inside it and
// fail loudly instead of writing an invalid file.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-120 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
