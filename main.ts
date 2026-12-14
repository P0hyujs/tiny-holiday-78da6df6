// Name a Tiny Holiday for Today — entry program.
// Writes one tiny invented holiday (name + one-line celebration, <= 140
// characters) to entry.txt in $MAKEFUN_OUTPUT_DIR (default ./out).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Warm Socks Day: warm two pairs of socks on the radiator, yours and someone else's, and don't say why.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
if (holiday.length < 1 || holiday.length > 140) {
  throw new Error(`holiday is ${holiday.length} characters, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday + "\n", "utf8");
