import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const source = new URL("./entry.txt", import.meta.url);
const text = readFileSync(source, "utf8");

// Gate: the bounty requires a single recipe text of 1-1000 characters.
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt is ${text.length} characters, outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(`Wrote /output/entry.txt (${text.length} characters)`);
