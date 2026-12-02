import { mkdirSync, writeFileSync } from "node:fs";

// "Name the Final Boss" — one original final-boss name, written to
// /output/entry.txt. Chosen for how epic it sounds aloud, how memorable
// it is, and how well it fits the last encounter: the mother of all
// static — the noise underneath every signal, finally given a name.
const NAME = "Mother of Static";

// Gate self-check: the sealed scorer only accepts 1–60 characters, and
// the judge brief wants a name of one to three words and nothing else.
// Fail loudly instead of writing an entry that cannot be judged.
const WORDS = NAME.trim().split(/\s+/);
if (NAME.length < 1 || NAME.length > 60 || WORDS.length < 1 || WORDS.length > 3) {
  throw new Error(
    `boss name fails the gate: ${NAME.length} chars, ${WORDS.length} words: ${JSON.stringify(NAME)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
