// A router with a conscience makes its confession in a single line.
// It was not a weak signal or a reboot; it simply refused to help
// turn a promised five-minute chat into another endless meeting.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I dropped your call on purpose: your boss said 'quick five-minute sync,' and I've seen your calendar — that was never going to be five minutes.";

// The grader tells us where the entry belongs through the environment.
// If that instruction is missing, stopping loudly beats guessing a path
// and scattering files somewhere the grader will never look.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the destination if needed, then leave exactly one entry file.
// Nothing is deleted here: the output folder may belong to the grader.
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, excuse + "\n", "utf8");
chmodSync(entryPath, 0o644);
