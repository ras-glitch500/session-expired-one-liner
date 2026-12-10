import { mkdirSync as makeDirectory, writeFileSync as saveUtf8 } from "node:fs";

// Keep the entry as one literal so punctuation reaches the file unchanged.
// Deliver the notice exactly as written; append nothing and trim nothing.
const entry = `Session expired. Log in again. Your unsaved draft's last words were yours: "just let me finish this\u2014"`;
const outputFolder = "/output";
const outputFile = `${outputFolder}/entry.txt`;

// The 199-character cap comes from the bounty rules, not from taste.
function enforceLimit(text) {
  const characterCount = [...text].length;
  if (characterCount > 199) {
    throw new Error(`Entry length ${characterCount} exceeds the 199-character cap.`);
  }
}

function placeEntry(text) {
  makeDirectory(outputFolder, { recursive: true });
  saveUtf8(outputFile, text, { encoding: "utf8" });
}

// Validate first; writeFileSync receives no newline to append.
enforceLimit(entry);
placeEntry(entry);
