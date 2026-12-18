import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: a strike, not a confession — punched, drooled on, flipped for the cold side all night, then asked to cover the alarm's shift for free. */
const line =
  "I'm on strike — punched, drooled on, and flipped for the cold side all night, and he still wants me to do the alarm's job for free.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
