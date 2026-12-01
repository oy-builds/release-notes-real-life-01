import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest changelog line for a real-life habit:
// reheating the same cup of coffee all morning and never drinking it.
const LINE =
  "v2.7.4: Coffee reheated 3 times since 07:12; microwave beeped 11 times, all ignored. BUG-4417 closed: drinking it remains wontfix.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
