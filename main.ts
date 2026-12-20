// The Funniest Text Your Dog Would Send You — make.fun entry.
//
// A dog with a phone would not waste it on philosophy. It would use
// the one technology that finally lets it report, in writing, that
// the household's most important appointment has been missed. The
// text borrows the tone of an official complaint — "per my last
// bark" — because the dog has clearly raised this before, at volume,
// beside the door, and been ignored by management.
//
// The grievance list is the joke's engine: walk overdue, bowl at
// half, and a squirrel conducting unauthorised business in the yard.
// Each item is small, urgent, and entirely reasonable from inside a
// dog's priorities. The program writes the text to
// /output/entry.txt, checks the gate in code, and verifies the file
// round-trips, so it reaches the judge exactly as sent: polite,
// formal, and one missed walk from resigning.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "Per my last bark: walk is 40 minutes overdue, bowl is at half, " +
  "and a squirrel is in the yard unsupervised.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (entry.length < 1 || entry.length > 160) {
  throw new Error("Entry must be 1-160 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// One sentence, formally filed: a second one would mean the dog
// had calmed down, and this dog has not calmed down.
const stops = entry.split(".").length - 1;
if (stops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
