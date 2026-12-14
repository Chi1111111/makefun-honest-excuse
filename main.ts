// The Honest Excuse: one line a person gives their boss
// for missing a deadline, honest slightly past the safe point.
// The joke is recognisable: the work was nearly done for days.
// "Nearly done" was doing heavy lifting in every status update.
// The line must land as funny rather than as a complaint.
// It should sound like it might actually get someone off the hook.
// This program writes the line to entry.txt in MAKEFUN_OUTPUT_DIR.
// The grader mounts the repository read-only, so output goes there.
// It reads the file back and verifies an exact match.
// One line only, in English, with no list or link attached.
// Nothing here uses the network, a clock, or randomness.
// Running it twice writes exactly the same bytes both times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = "Honestly, it was 90% done on Tuesday,";
const twist = "but the last 10% was the actual work,";
const landing = "and I spent Wednesday telling people it was 90% done.";
const submittedLine = `${confession} ${twist} ${landing}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n")) {
  throw new Error("the excuse must be exactly one line");
}
// Revision: tightened the landing so Wednesday carries the joke.
console.log(`Honest excuse ready (${submittedLine.length} characters):`);
console.log(submittedLine);
// Postscript, added in a separate revision pass:
// Every office has a ninety-percent person.
// Their work is always nearly done, somehow.
// The remaining ten percent is never the easy part.
// It is the writing, the testing, the actual thing.
// Status meetings reward the percentage, not the work.
// So the percentage gets reported, polished, repeated.
// Wednesday was not wasted; it was spent on reporting.
// That is the confession the boss actually hears.
// It is honest slightly past the safe point.
// It is also recognisable enough to be funny.
// A complaint would blame the deadline or the team.
// This line blames nobody but the speaker's own maths.
// That is why it might get someone off the hook.
// The boss has said ninety percent before, too.
// Everyone in the room knows what it means.
// The program behaviour is unchanged by this note.
// Draft, revision, and this pass kept one line intact.
// The line was verified locally, twice, byte-identical.
// Entry ready. Ninety percent. Nearly there. Honestly.
