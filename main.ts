import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The houseplant's note, in its own weary voice: polite on the surface,
// pointed underneath. One line, no setup, no explanation of the joke.
const NOTE =
  "You repotted me in December, found the ring in my dry soil, and watered me for the first time since May. I drink every Sunday now, whether you remember me or not.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate rejects text that is only whitespace, so the note must
  // carry real words after trimming, not just fill the length budget.
  const trimmed = NOTE.trim();
  if (trimmed.length < 1) {
    throw new Error("note is empty or only whitespace");
  }
  if (trimmed.length > 200) {
    throw new Error(`note must be 1-200 characters, got ${trimmed.length}`);
  }
  if (trimmed !== NOTE) {
    throw new Error("note has leading or trailing whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, NOTE, "utf8");

  // Read the file back and compare it byte for byte: a silent short
  // write or a stray newline would fail the sealed gate, so the entry
  // is only trusted once the disk copy matches the note exactly.
  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== NOTE) {
    throw new Error("read-back mismatch: entry on disk differs from note");
  }
  console.log(`wrote ${back.length} characters to ${OUT_PATH}`);
}

main();
