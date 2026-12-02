import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my alarm clock unionized, demanded weekends off, and is currently negotiating with my snooze button's lawyer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
