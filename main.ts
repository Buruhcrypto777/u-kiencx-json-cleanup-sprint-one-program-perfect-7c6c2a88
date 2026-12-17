import { mkdirSync, writeFileSync } from "node:fs";

// The entry text is the source of a Node.js 22 program (standard
// library only) that cleans up a JSON array read from stdin.
const entry = `// JSON cleanup: keep the first record per id, sort by numeric id.
const { readFileSync } = require("node:fs");

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: a Map keeps the first record seen for each id;
// later duplicates, whatever data they carry, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids numerically, never as strings and never by
// subtraction, so negatives and large safe integers order right.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Records go back untouched, so every field, in its original
// order, is preserved.
// Empty input yields "[]"; nothing else is printed.
process.stdout.write(JSON.stringify(sorted));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
