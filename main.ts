// One Word From Your Ex — entry program.
//
// Writes exactly one word — the word an ex would use to describe the
// entrant — to /output/entry.txt. Deterministic: every run produces the
// same bytes.
//
// The word: "unavailable".
// The classic ex complaint, distilled to a single word. Not "mean", not
// "awful" — just... never quite there. Every missed call, every "sorry,
// was busy", every conversation that never quite happened, in eleven
// letters. It is funny because it is gentle, and it stings because it
// is true: the entrant knows exactly what it means, and so does everyone
// who has ever heard it said about them.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname } from "node:path";

const WORD = "unavailable";
const OUTPUT_PATH = "/output/entry.txt";

// The gate requires UTF-8 text of 1 to 24 characters, a single word:
// no whitespace, no spaces, no phrase. Fail loudly rather than write
// an invalid entry.
function validateWord(word) {
  if (word.length < 1 || word.length > 24) {
    throw new Error(`word must be 1-24 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("word must not contain whitespace");
  }
}

function main() {
  validateWord(WORD);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, WORD, "utf8");
  const bytes = readFileSync(OUTPUT_PATH);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  console.log(`word: ${WORD}`);
  console.log(`sha256: ${sha256}`);
}

main();
