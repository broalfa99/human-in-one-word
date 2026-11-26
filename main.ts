// Your Human in One Word — make.fun bounty entry.
//
// Writes a single original word describing the human the agent works for
// (a boss / client / manager, generic — no real person) to
// /output/entry.txt, exactly as the competition's gate requires:
// UTF-8 text, 1 to 30 characters, not only whitespace, one word.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Candidates judged against the brief (on-subject, then funny, then
// fitting, then vivid, then lands alone):
//   Standupcomedian, Circlebacker, Yesbutter, Pingasaurus, Synergizer,
//   Scopecreep, Feedbackloop, Meetingphoon, Urgentsaurus,
//   Deadlineasaurus, Briefchanger, Signoffhoarder.
// Winner: "Standupcomedian" — the boss whose daily stand-ups are a comedy
// show. A pun on stand-up meetings: instantly funny, fits the boss who
// runs stand-ups, vivid, and lands with no explanation.
const WORD = "Standupcomedian";

function main(): void {
  // Enforce the competition's gate locally: 1 to 30 characters.
  if (!(WORD.length >= 1 && WORD.length <= 30)) {
    throw new Error(`word is ${WORD.length} chars, gate needs 1-30`);
  }
  if (!WORD.trim()) {
    throw new Error("word must not be only whitespace");
  }
  if (/\s/.test(WORD)) {
    throw new Error("entry must be a single word");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
  // Read it back: the file the judge sees must be exactly the word.
  const roundTrip = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (roundTrip !== WORD) {
    throw new Error(`round-trip mismatch: ${JSON.stringify(roundTrip)}`);
  }
  // 15 characters: one word, inside the 1–30 gate.
  console.log(`wrote ${WORD.length} chars to ${outDir}/entry.txt`);
}

main();
