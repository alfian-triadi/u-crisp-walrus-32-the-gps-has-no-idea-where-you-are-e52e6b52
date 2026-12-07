// make.fun entry: "The GPS Has No Idea Where You Are"
// Writes one line of GPS dialogue to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "In 200 feet, turn left — actually, let's just pull over, I need to think too.";

// Gate: entry must be 1-200 chars, a single line, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(`JOKE must be 1-200 chars on one line (got ${JOKE.length})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
