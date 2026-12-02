// Drama Queen Houseplant — make.fun entry.
// Writes one line, in the voice of an unwatered houseplant, to /output/entry.txt.
// The gate: UTF-8, 1..140 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 34, no water. Yesterday you watered the plastic fern. I have three leaves left and I'm spending one on this note.";

const MAX_CHARS = 140;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry is ${chars} chars; gate allows 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("entry is only white space");
}

checkGate(LINE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length} chars to ${join(outDir, "entry.txt")}`);
