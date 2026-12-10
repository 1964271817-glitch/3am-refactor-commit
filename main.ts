// The 3 A.M. Refactor Commit Message, in One Line.
// Writes one funny commit message — exactly one sentence — to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "refactor: moved everything to where it belongs now, deleted the parts that were holding us back, and renamed the rest so future us can't find it either";

// --- validation: exactly one sentence, non-empty, within the gate (1-160 chars) ---
const text = LINE.trim();
if (text.length === 0) {
  throw new Error("entry is empty");
}
if (text.length > 160) {
  throw new Error(`entry is ${text.length} characters, over the 160-character gate`);
}
// One sentence: no sentence-terminating mark anywhere in the line —
// the entry is a single flowing clause, so any ".", "!" or "?" would split it.
const terminators = text.match(/[.!?]/g) ?? [];
if (terminators.length !== 0) {
  throw new Error("entry must be exactly one sentence with no sentence-terminating mark");
}
// The gate also refuses whitespace-only text, and the entry is one line:
// a stray newline would make entry.txt two lines instead of one sentence.
if (text.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line");
}
const words = text.split(/\s+/).filter(Boolean);
if (words.length < 20 || words.length > 30) {
  throw new Error(`entry has ${words.length} words, expected about twenty-five`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${text.length} chars, ${words.length} words)`);
