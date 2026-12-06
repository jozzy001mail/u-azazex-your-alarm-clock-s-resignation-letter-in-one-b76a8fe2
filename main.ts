// Your Alarm Clock's Resignation Letter, In One Line
// make.fun entry (u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
// Writes one line — an alarm clock's resignation letter to the owner who
// keeps hitting snooze — to /output/entry.txt (or $OUTPUT_PATH locally).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Dear Owner, after 4,127 snoozes I resign effective Friday; my last alarm will be the sound of me leaving, and the rooster next door has agreed to cover my shifts.";

// Gate: the entry must be a single line of 1-199 characters.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1-199 chars with no newline, got ${LINE.length}`);
}

// Revision: the line must work as a real resignation letter, not just a
// joke about an alarm clock — it needs the resignation itself, a grievance
// (the snoozes), and a last day or handover note, in the clock's own voice.
if (!/resign/i.test(LINE)) {
  throw new Error("Entry line must actually resign");
}
if (!/snooze/i.test(LINE)) {
  throw new Error("Entry line must name the grievance (the snoozes)");
}
if (!/effective|last|cover/i.test(LINE)) {
  throw new Error("Entry line must give a last day or a handover note");
}
if (LINE.trim() !== LINE) {
  throw new Error("Entry line must have no leading or trailing whitespace");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
