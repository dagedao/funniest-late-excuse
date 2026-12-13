// One line: the funniest excuse for being late.
// Writes the excuse to entry.txt in the output directory and exits.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I arrived 20 minutes early, panicked, went home, and came back late like a professional.";

// The gate wants UTF-8 text of 1 to 200 characters, one line, not blank.
if (excuse.length < 1 || excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-200 characters, got ${excuse.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
