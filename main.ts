// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry =
  "Sorry I'm late: my toddler hid my shoes, then hid herself, and legally I had to find her first.";

function validate(line: string): void {
  if (!line.trim()) throw new Error("entry must not be empty");
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  if (line.length > 160) throw new Error(`entry too long: ${line.length} > 160`);
}

function writeEntry(line: string): string {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown;
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, line + "\n", "utf8");
      const readBack = readFileSync(target, "utf8").replace(/\r?\n$/, "");
      if (readBack !== line) throw new Error(`read-back mismatch at ${target}`);
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("could not write entry");
}

validate(entry);
console.log(entry);
console.log(`(${entry.length} characters)`);
const writtenTo = writeEntry(entry);
console.log(`Wrote ${writtenTo}`);
