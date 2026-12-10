import { mkdirSync, writeFileSync } from "node:fs";

const line = 'Session expired. Log in again. Your unsaved draft\'s last words were yours: "just let me finish this—"';

if (line.length > 199) {
  throw new Error(`Entry is ${line.length} characters; the maximum is 199.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
