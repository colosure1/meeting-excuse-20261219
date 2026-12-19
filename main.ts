// Missing-meeting excuse entry: one English sentence, at most 20 words.
// The calendar invite gets framed as the one who stood him up,
// which makes the absence a mutual breakup, not a no-show.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, boss — the calendar invite ghosted me first, so I assumed we were both playing hard to get.";

const words = line.trim().split(/\s+/).length;
if (words > 20) {
  throw new Error(`entry must be at most 20 words, got ${words}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry ready: ${words} words, invite still has not texted back`);
