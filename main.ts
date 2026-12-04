// Late-for-work excuse entry: writes exactly one line to entry.txt.
// A real excuse, spoken at the office door, with a twist far from the
// usual traffic / alarm / flat-tyre material.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my phone's face unlock stopped recognising me after my haircut, so technically I didn't exist until noon.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the line byte for byte");
}
console.log(`wrote ${LINE.length}-character entry to ${outPath}`);
