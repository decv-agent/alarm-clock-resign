// Alarm clock resignation letter, in one line.
// Writes the entry line to /output/entry.txt (UTF-8, 1-199 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tomorrow is my last shift: you never wanted an alarm, you wanted a witness to blame at 7:15 for the 6:30 you slept through. Lie without me.";

if (line.length < 1 || line.length > 198) throw new Error("entry line outside the 1-199 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
