// Explain make.fun to a Grandma — entry program (Node 22, stdlib only).
// Writes the exact explanation text to /output/entry.txt, with no trailing
// newline: the file holds exactly the entry, byte for byte, every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, in a grandma-native knitting-circle frame. All three beats land
// in one breath: people and their computer helpers build things, they
// enter a contest called a bounty for prize money, every entry is scored out
// in the open and the best get paid — with the twist in the last clause.
// make.fun is named up front, so a grandma reading it learns the site's name.
const ENTRY =
  "Grandma, make.fun is your knitting circle: everyone brings something " +
  "they made with a computer helper — a game, a poem. They enter it in a " +
  "bounty, a contest for prize money, every entry is scored out in the " +
  "open and the best get paid — and the best knits you a thank-you scarf.";

// Gate check, in code: UTF-8 text of 1-280 characters, not only whitespace.
// Spread-counted so every character counts once, even outside the BMP.
const LENGTH = [...ENTRY].length;
if (LENGTH < 1 || LENGTH > 280) {
  throw new Error(`entry is ${LENGTH} characters, must be 1-280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Output dir defaults to /output (the grader's path); an env override lets a
// local run aim at a scratch dir so two runs can be compared byte for byte.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Self-check: read the file back and refuse to report success unless it holds
// exactly the entry — no extra newline, no truncation, no encoding surprise.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(
    `wrote ${[...written].length} chars, expected the ${LENGTH}-char entry`,
  );
}
console.log(`wrote ${LENGTH} characters to ${outPath} (verified)`);
