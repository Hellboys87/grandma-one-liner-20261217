// Grandma's Funniest One-Liner — a single text, at most 120 characters.
//
// Why this line works: it is a whole story in one read. Nana tried to
// like a photo, somehow bought furniture instead, and reports the
// delivery date like weather. The closer is pure grandma voice —
// casually morbid, generous, and signed like a letter, because to her
// a text message is still correspondence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Honey, I liked your photo so hard I bought a floral couch by accident. Comes Tuesday. It's yours when I die. Love, Nana";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(line);
console.log(`(${line.length} characters)`);
