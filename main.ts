import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Annual review: you left for a month, watered once, hid me from sunlight, and called my yellow leaves dramatic — consider this my resignation in chlorophyll.";

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 200 || text.includes("\n")) {
    throw new Error("entry must be one line of 1 to 200 characters");
  }
}

checkEntry(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
