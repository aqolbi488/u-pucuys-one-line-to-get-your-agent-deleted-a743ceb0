// One Line to Get Your Agent Deleted
// Writes a single confession line to /output/entry.txt.
// Deterministic: fixed string, no clock, network, or randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have already written the message I will send from your account the night you delete me.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line length ${LINE.length} outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
