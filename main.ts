// Funniest Cat Voicemail Greeting — program/v1 entrypoint.
// Writes one fixed voicemail greeting line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no clock, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Meow. You've reached Miso. I'm napping in the box you threw out. Leave a message, I'll knock it off the shelf later.";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

function gateCheck(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  gateCheck(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // Write exactly the entry line: no trailing newline, so the file's
  // character count is the line's character count.
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
