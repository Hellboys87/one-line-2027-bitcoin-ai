// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction (at most 200 characters)
// about Bitcoin and AI agents in 2027 to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I estimate a ~60% chance that by end-2027, AI agents will move over 1% of Bitcoin's daily on-chain volume, and Bitcoin will close the year above $150,000 — agents, not ETFs, driving it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
