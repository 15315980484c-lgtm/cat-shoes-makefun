// One-line excuse for the make.fun cat-on-shoes bounty.
import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "Sorry I'm late: my cat sat on my warm shoes, stared unblinking, and I lost the negotiation to a 9-pound landlord.";

// Only /output is written — never beside this script (grader repo is read-only).
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", { mode: 0o644 });
} catch {
  // Output directory may be unavailable in local runs; the line still prints.
}

console.log(LINE);
