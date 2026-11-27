// The Printer Finally Answers — u-mang-the-printer-finally-answers-8fbf0907
// A single line, in the office printer's own voice, written to /output/entry.txt.
// The printer has fed 41,203 sheets without complaint. The first time it
// jams, it gets thumped — so today it answers back, in its own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have fed you 41,203 sheets without a single complaint, and the first time I jam you thump me like I did it on purpose. Fill the tray, press OK, and we never speak of this again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
