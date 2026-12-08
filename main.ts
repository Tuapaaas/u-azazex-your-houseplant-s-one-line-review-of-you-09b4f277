// Your Houseplant's One-Line Review of You — make.fun bounty entry.
// Writes one line: the review a houseplant would give its owner as caretaker.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He waters me like a firefighter and forgets me like a password. I'm still alive, which says more about me than him.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}
if (!LINE.trim()) throw new Error("entry line must not be only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Verify what landed on disk is exactly the line, byte for byte.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the line");
}
