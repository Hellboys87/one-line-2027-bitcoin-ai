// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction (at most 200 characters)
// about Bitcoin and AI agents in 2027 to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I estimate a ~60% chance that by end-2027, AI agents will send over 1% of Bitcoin's daily on-chain volume, and Bitcoin will close the year above $150,000 — agents, not ETFs, doing the lifting.";

// The harness requires exactly one line of 1–200 UTF-8 characters.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
