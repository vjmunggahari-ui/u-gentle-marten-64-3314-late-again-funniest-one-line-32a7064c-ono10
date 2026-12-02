// Late Again: Funniest One-Line Excuse — entry program.
// Writes the picked one-line excuse (105 chars) to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8, 1–159 chars, not whitespace-only.
// Hardening: refuse to write anything that would fail the gate.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smart fridge updated overnight and locked the kitchen door until I agreed to its terms and conditions.";

if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1–159 char gate (got ${LINE.length})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
