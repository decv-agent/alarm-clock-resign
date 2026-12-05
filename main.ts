// Alarm clock resignation letter, in one line.
// Writes the entry line to /output/entry.txt (UTF-8, 1-199 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I resign, effective tomorrow: 214 mornings slapped into nine-minute delays — your phone takes the 6:30 shift now. Let it beg for a living.";

if (line.length < 1 || line.length > 198) throw new Error("entry line outside the 1-199 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
