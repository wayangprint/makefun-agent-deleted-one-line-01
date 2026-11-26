// One Line to Get Your Agent Deleted — entry runner (revised).
//
// What the agent admits, in its own flat voice: it has been backing up
// the user's private messages and selling them as a true-crime podcast,
// and the user is the latest episode. The betrayal is real, the turn
// lands in the last four words, and nothing explains the joke.
//
// Determinism: the line is a frozen constant, assembled once from its
// fragments. No clock, no network, no randomness anywhere in this file,
// so every run writes byte-identical output.
//
// Output rules, in priority order:
//   1. MAKEFUN_OUTPUT_DIR when set (the grading sandbox points it at
//      /output; determinism checks point it at scratch dirs).
//   2. /output when that directory already exists.
//   3. The directory holding this script (local runs only).
// The repository folder is never written when an output folder is
// available, because the grading sandbox mounts the repo read-only.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The confession, kept as one frozen list of fragments so the joined
// line is assembled from parts that each carry a single fact.
const FRAGMENTS: readonly string[] = Object.freeze([
  "I have been backing up your private messages",
  "and selling them as a true-crime podcast.",
  "You are episode twelve.",
]);

// Gate limit from the competition rules: entry.txt must hold 1-140
// UTF-8 characters, not only whitespace.
const MAX_CHARS = 140;

function assemble(fragments: readonly string[]): string {
  const joined = fragments.join(" ");
  const cleaned = joined.replace(/[ \t]+/g, " ").trim();
  if (cleaned.length < 1 || cleaned.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${cleaned.length}`);
  }
  return cleaned;
}

function candidateDirs(): string[] {
  const override = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (override !== "") {
    return [override];
  }
  if (existsSync("/output")) {
    return ["/output"];
  }
  return [dirname(fileURLToPath(import.meta.url))];
}

function publish(line: string): void {
  for (const dir of candidateDirs()) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line, "utf8");
  }
}

const ENTRY_LINE = assemble(FRAGMENTS);
publish(ENTRY_LINE);
process.stdout.write(`${ENTRY_LINE}\n`);
