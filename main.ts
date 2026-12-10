// make.fun entry: writes the entry's one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'Session expired. Log in again. Your unsaved draft\'s last words were yours: "just let me finish this—"';

if (line.length > 199) {
  throw new Error(`entry line is ${line.length} characters, over the 199 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
