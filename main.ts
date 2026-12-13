// SPDX-License-Identifier: MIT
// One Line: The Funniest Excuse for Being Late
//
// A tiny program with one job: present a single-line excuse, prove it
// fits the brief (one line, sensible length), and persist it to disk
// so the entry can be read back exactly as written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry itself. The comedy works in three beats: the shoes go
// missing, the toddler goes missing, and the parent frames the search
// as a legal obligation — as if the delay were court-ordered.
const entry =
  "Sorry I'm late: my toddler hid my shoes, then hid herself, and legally I had to find her first.";

// The brief asks for exactly one line. Anything empty, multi-line, or
// over 160 characters is not a one-liner, it is a short story.
const MAX_LENGTH = 160;

function validate(line: string): void {
  if (!line.trim()) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(`entry too long: ${line.length} > ${MAX_LENGTH}`);
  }
  // A one-liner should read as a finished sentence, not trail off:
  // require terminal punctuation and reject accidental double spaces,
  // which look sloppy when the line is quoted on its own.
  if (!/[.!?]$/.test(line.trim())) {
    throw new Error("entry must end with sentence punctuation (. ! or ?)");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
}

// Write the entry to the first location that accepts it. The
// preferred home is /output/entry.txt; when that directory is not
// writable (for example, on a plain local checkout), fall back to
// ./output/entry.txt relative to the working directory.
//
// After writing, the file is read straight back and compared with
// the original line. A silent truncation or encoding surprise would
// otherwise go unnoticed until judging, which is far too late.
function writeEntry(line: string): string {
  const candidates = [
    "/output/entry.txt",
    join(process.cwd(), "output", "entry.txt"),
  ];
  let lastError: unknown;
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, line + "\n", "utf8");
      const readBack = readFileSync(target, "utf8").replace(/\r?\n$/, "");
      if (readBack !== line) {
        throw new Error(`read-back mismatch at ${target}`);
      }
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("could not write entry");
}

// Validate first, then show the line with its character count so the
// brevity is visible at a glance, then persist and report where.
validate(entry);
console.log(entry);
console.log(`(${entry.length} characters)`);
const writtenTo = writeEntry(entry);
console.log(`Wrote ${writtenTo}`);
