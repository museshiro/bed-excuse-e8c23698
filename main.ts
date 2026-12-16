import { mkdirSync, writeFileSync } from "node:fs";

// The bed speaks for itself: one line, first person, under 280 characters.
const excuse: string =
  "I didn't trap you — you signed a 90-night trial, the pillow witnessed it, and this morning I exercised my option to renew you horizontally.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
} catch {
  // Fallback for local runs where /output is not writable.
  writeFileSync("./entry.txt", excuse + "\n", "utf8");
}
