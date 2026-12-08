// Funniest CAPTCHA One-Liner — program/v1 entry.
// Writes a single line, spoken by the CAPTCHA itself to the human
// trying to prove they are not a robot, to /output/entry.txt.
// The joke: the CAPTCHA politely lets slip that the real test was
// never the traffic lights — it was your hesitation. Robots are fast;
// only a human dithers, so your slowness is the proof. The machine
// is polite, suspicious, faintly smug, and already sure of the answer.

import { mkdirSync, writeFileSync } from "node:fs";

// The one line the CAPTCHA says. Kept as a single string literal.
const ENTRY =
  "Click every traffic light. Take your time \u2014 a robot would already be done.";

// Gate guard: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace, and exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 character gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
