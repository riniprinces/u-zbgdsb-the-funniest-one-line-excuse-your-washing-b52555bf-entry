// The washing machine, caught, gives its excuse in one line.
// Drafts weighed a wet towel left on the lid, pocket-tissue confetti,
// a filter cleaned only once it smelled like a swamp, and a shoe put
// through Delicates. The overloaded-drum grudge won: it is the most
// concrete, petty, and visual, with the punchline in the back half.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 160;

const excuse =
  "I ate your left pink sock because you crammed 9kg into my 7kg drum, sat on my lid to shut it, and called that a normal Tuesday.";

function validate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("blank entry");
  if (/[\r\n]/.test(text)) problems.push("more than one line");
  if (text.length > MAX_CHARACTERS) {
    problems.push(`${text.length} characters exceeds ${MAX_CHARACTERS}`);
  }
  if (text.startsWith('"') && text.endsWith('"')) {
    problems.push("whole line wrapped in quotation marks");
  }
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
}

function main(): void {
  validate(excuse);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, excuse, { encoding: "utf8" });
  process.stdout.write(`${excuse}\n`);
  process.stdout.write(`wrote ${excuse.length} characters to ${OUTPUT_PATH}\n`);
}

main();
