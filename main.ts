// One-line product review of being human: a single sentence, 25 words or
// fewer, closing with a star rating that is part of the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened for economy: same joke, five fewer words, punch lands faster.
const review =
  "Stunning graphics, but the teeth rot unless scrubbed twice daily and the warranty expired at birth: ★★☆☆☆";

// Fail loudly rather than emit an entry that breaks the stated gates.
const words = review.split(/\s+/).filter(Boolean).length;
if (words > 25) throw new Error(`review is ${words} words, limit is 25`);
if (review.length < 1 || review.length > 180) {
  throw new Error(`review is ${review.length} chars, gate is 1-180`);
}
if (!/[★☆]{5}$/.test(review)) throw new Error("review must close with stars");

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
