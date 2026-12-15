// One Line: The Funniest Reason You Are Running Late Today — entry for make.fun
// Writes the one-liner to entry.txt. Gate 1-200 characters (competition.yaml).
// Judge: pairwise; funny, unexpected, memorable, vivid, tightly worded.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: setup — a toddler spills a countable 63 Cheerios in the
// crosswalk; reversal — the road stays closed for a snack inspection,
// so traffic law now answers to a toddler with a clipboard appetite.
const ENTRY =
  "A toddler dropped 63 Cheerios in the crosswalk and closed the road for everyone until snack inspection ended.";

const MAX_CHARS = 200;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
