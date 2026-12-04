// One Line Only: The Late-for-Work Excuse Contest
// Writes the single excuse line the judge will compare pairwise.

import { mkdirSync, writeFileSync } from "node:fs";

const THE_EXCUSE =
  "I was ready on time, but my cat sat on my shoes, and legally I couldn't move.";

const OUTPUT_PATH = "/output/entry.txt";

function emitExcuse(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, THE_EXCUSE, "utf8");
}

emitExcuse();
