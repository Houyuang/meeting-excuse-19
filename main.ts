import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One sentence, 19 words: the excuse an employee says to the boss.
// Beat 1: joined the wrong meeting instead of the boss's.
// Beat 2: presented confidently anyway (the self-set trap springs).
// Beat 3: Marketing now thinks the speaker leads their roadmap —
// the mistake has become a job, and the boss inherits the problem.
const entry =
  "Sorry, I joined the wrong meeting instead of yours, presented confidently, and Marketing now thinks I lead their roadmap.";

// Gate self-check: 1-150 characters, one sentence, at most 20 words.
const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 150 || words > 20 || !entry.endsWith(".")) {
  console.error(`gate check failed: ${entry.length} chars, ${words} words`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
