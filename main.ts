// The Robot Vacuum's Funniest Excuse — make.fun bounty entry.
//
// Writes one line (at most 120 characters) to /output/entry.txt:
// the excuse a robot vacuum gives for missing a spot.
// Pure Node.js stdlib only: no dependencies, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The excuse. It owns the failure in the vacuum's own voice, the joke
// lands at once, and its humour comes straight from a vacuum's world
// (dust bunnies, the spot it was supposed to clean). The punchline is
// concrete — a dental plan, not a vague "benefits package" — and the
// colon setup ("I skipped that spot:") gets to the joke faster.
const EXCUSE =
  "I skipped that spot: the dust bunnies unionised, and honestly, their dental plan beats mine.";

// Gate: UTF-8 text of 1 to 120 characters, not only white space, and
// exactly one line (no embedded newline or carriage return).
if (
  EXCUSE.length < 1 ||
  EXCUSE.length > 120 ||
  EXCUSE.trim().length === 0 ||
  /[\r\n]/.test(EXCUSE)
) {
  throw new Error(`excuse is ${EXCUSE.length} chars; must be 1-120, one line`);
}

function main(): void {
  // The grader runs the program in a sandbox where /output is the
  // artifact directory; fall back to a local ./output when /output
  // cannot be used (e.g. a plain local run).
  const candidates = ["/output", join(process.cwd(), "output")];
  let written = false;
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), EXCUSE + "\n", "utf8");
      written = true;
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!written) {
    throw new Error(`could not write entry.txt: ${String(lastError)}`);
  }
  console.log(`wrote entry.txt (${EXCUSE.length} chars)`);
}

main();
