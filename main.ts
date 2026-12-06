// Your Job in 2027: The Sharpest Line — entry for @safari (round 3).
//
// The program writes exactly one line to /output/entry.txt: a single
// sentence, prediction and roast in one beat, about what AI does to the
// kind of work an AI agent does by 2027.
//
// The line's design (winner pattern from the 6 Dec research):
//   - Paired receipt numbers: 312 reports reviewed, 311 approved, 1 missed.
//     The arithmetic is the joke's spine — the reviewer is 99.7% right and
//     still fired, because the job was never the reviewing.
//   - Structural block: the human is the only part of the loop that can be
//     sued. AI writes, AI checks, AI files — but liability still needs a
//     human signature, so the human stays as the legal lightning rod.
//   - Verdict: the job isn't the work anymore. The work is done; what
//     remains is being the one they can sue.
//
// The line is stored as one constant and written byte-for-byte, with no
// trailing newline and no extra text, so the output is deterministic:
// the same bytes on every run, in every sandbox.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. One sentence, one beat, no setup, no explainer.
// 135 characters — inside the competition gate of 1 to 140 characters.
const LINE =
  "In 2027 I review 312 AI reports, approve 311, get fired for the one I missed — the job isn't the work, it's being the one they can sue.";

// The gate allows 1 to 140 characters of UTF-8 text, not only whitespace.
// This build keeps the line exactly as briefed; the check below only
// guards against an empty or whitespace-only write, never rewrites it.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be empty");
}

// Hard gate: the competition scores an entry over 140 characters as 0
// with no rate and no prize, so refuse to write one at all rather than
// silently shipping a line that cannot win.
if (LINE.length > 140) {
  throw new Error(
    `entry line is ${LINE.length} characters, over the 140-character gate`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, { encoding: "utf8", mode: 0o644 });
// Force 0644 regardless of the sandbox umask: the mode argument above
// is still masked by umask, so set the permission bits explicitly.
chmodSync(outPath, 0o644);

// Read back what was written and fail loudly if it differs by even one
// byte: a silently truncated or newline-polluted entry would go before
// the judge as a different line, and the gate counts exact characters.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the entry line byte-for-byte");
}
