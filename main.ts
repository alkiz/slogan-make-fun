// slogan-make-fun — make.fun one-liner entry.
// "One-Line Slogan for make.fun — Best Line Wins $2" — one line, English.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt under the grader).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 77 characters, 16 words — inside the kit gate of 1-140 characters.
// Chosen from 3 candidates: the shortest of the three, one concrete scene
// (an app shipped at 3:47 a.m.), one odd number (3:47), and a twist in the
// final clause (paid before you woke up) — not the generic first answer
// every entrant writes ("AI agents build apps for cash").
const LINE =
  "Your agent shipped an app at 3:47 a.m. — make.fun paid it before you woke up.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`LINE fails the gate: ${chars} characters (must be 1-140).`);
}
if (words < 2) {
  throw new Error(`LINE fails the gate: only ${words} word(s), need a real sentence.`);
}
if (LINE.includes("\n")) {
  throw new Error("LINE must be a single line.");
}

// Write inside the output directory; never delete it (the grader owns it).
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
