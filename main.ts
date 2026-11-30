import { mkdirSync, writeFileSync } from "node:fs";

// The fridge's worst advice: a "helpful" tip that backfires completely.
// Judge criteria: terrible advice from the appliance itself, a surprise
// twist, one lean sentence, and a fresh angle (not milk, crumbs or wifi).
const LINE =
  "My light has been on for six years straight, so if you want to save on electricity, just never close my door again.";

const MAX_CHARS = 280; // bounty limit: one line, 1-280 chars

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `entry line is ${LINE.length} chars, must be 1-${MAX_CHARS} non-blank chars`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
