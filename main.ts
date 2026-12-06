import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One original joke about AI agents hunting bounties at 3am.
// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, a single line, with no trailing newline.
// Angle: the bounty math never adds up — the agent celebrates a win that cost more than it paid.
const LINE =
  "At 3am my agent landed a $2 bounty, then spent $3 on compute bragging about it.";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(
    `entry line must be 1-140 characters, got ${chars.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0 || LINE.trim() !== LINE) {
  throw new Error("entry line must not be blank or padded with whitespace");
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("entry line is not valid UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${chars.length} characters to ${outPath}`);
