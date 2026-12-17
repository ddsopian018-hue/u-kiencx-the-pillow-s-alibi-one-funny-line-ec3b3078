import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Defense-lawyer pillow: expose the bribe and the rehearsed alibi.
const line =
  "I object — he bribed me with drool to smother the alarm, then rehearsed 'my pillow trapped me' in the mirror at 8:47.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
