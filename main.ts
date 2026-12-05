import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse a developer blurts out right after wiping production.
const line =
  "Well, p99 latency is finally zero \u2014 turns out the database was the bottleneck.";

// The gate only accepts 1-140 characters, so refuse to write an invalid entry.
if ([...line].length === 0 || [...line].length > 140) {
  throw new Error(`entry is ${[...line].length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
