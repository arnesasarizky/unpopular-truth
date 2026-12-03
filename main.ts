import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one unpopular truth: 112 characters, no trailing newline.
const ENTRY =
  "Nobody goes to a meeting to decide anything; they go so nobody can later say the decision was made without them.";

// The gate only accepts 1 to 200 characters: refuse to write anything else.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
