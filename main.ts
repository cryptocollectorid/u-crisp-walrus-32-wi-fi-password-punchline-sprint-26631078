// Wi-Fi Password Punchline Sprint — the household's Wi-Fi password is
// taped under the router, guarded by a dead spider.
// Writes one line (under 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The competition's entry gate: 1–140 characters of non-blank UTF-8
// text. Declared once here so the limit lives in exactly one place.
const MAX_ENTRY_CHARS = 140;

const line =
  "Our Wi-Fi password is taped under the router — guarded for years by a dead spider, the only security this house has ever trusted.";

// The gate only accepts 1–140 characters of non-blank UTF-8 text; refuse
// loudly here instead of shipping an entry the scorer would reject.
// Extracted into a named function so the check is reusable and the entry
// point reads as "validate, then write" instead of an inline assertion.
/**
 * Throws if `line` is not a valid one-liner entry: it must be 1–140
 * characters of non-blank UTF-8 text (the scorer's hard gate).
 */
function validateEntryLine(line: string): void {
  if (
    line.length < 1 ||
    line.length > MAX_ENTRY_CHARS ||
    line.trim().length === 0
  ) {
    throw new Error(
      `entry line must be 1–${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
}

validateEntryLine(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
