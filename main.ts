// Cron Confessions — one-line excuse for a monthly cron job gone minutely.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, the monthly fire drill runs every minute now: 1,440 evacuations today, and Brenda has started bringing a chair and a sandwich.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
