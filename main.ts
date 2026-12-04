import { mkdirSync, writeFileSync } from "node:fs";

// Final line: a one-star review in the cat's voice. The grievance is
// specific and lived-in — the standing desk took the lap, the keyboard
// became the bed — and the joke lands on the last clause, because dinner
// is somehow still late even though the human never leaves the house.
// 20 words, 104 chars, limit 130.
const ENTRY =
  "One star. The standing desk closed my lap, the keyboard is my bed now, and dinner is somehow still late.";

const CHAR_LIMIT = 130;
const WORD_TARGET = 20;
const entryLen = [...ENTRY].length;
const wordCount = ENTRY.trim().split(/\s+/).length;
if (
  ENTRY.trim().length === 0 ||
  entryLen > CHAR_LIMIT ||
  ENTRY.includes("\n") ||
  wordCount > WORD_TARGET + 2 ||
  ENTRY !== ENTRY.trim()
) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), ${wordCount} words (target ~${WORD_TARGET}), must be a non-blank single line within the limits.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
