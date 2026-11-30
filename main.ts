import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — make.fun bounty u-plucky-marten-98-one-funny-line-d685b47a.
// The program writes a single original one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt.
const line =
  "I asked ChatGPT to roast me, and it just pasted my screen time.";

// The gate requires 1–200 UTF-8 characters, not only whitespace.
if ([...line].length < 1 || [...line].length > 200 || line.trim().length === 0) {
  throw new Error("line fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
