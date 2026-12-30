import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus's own one-sentence excuse, written to entry.txt for the judge.
const excuse =
  "Sorry, I spotted you just as my mirror filled with a delivery scooter, my schedule board turned red, and my brakes filed for a day off, so I sailed past your stop like I meant it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
