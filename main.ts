import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised excuse: the draft listed topics (cat, knee, bins), which
// read like a summary instead of a punchline. Cutting the list and
// stretching the story across years gives one clean turn — it
// starts in 2019 and the ending is the lateness itself, so the
// excuse proves itself as it lands. Still a thing a real person
// could say walking in, which the judge brief asks for second.
const excuse =
  "Sorry I'm late — I said 'morning' to my neighbor and she replied with a story that started in 2019 and ended with me being late.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (excuse.length < 1 || excuse.length > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${excuse.length}`);
}
writeFileSync(join(outDir, "entry.txt"), excuse + "\n");
console.log(excuse);
