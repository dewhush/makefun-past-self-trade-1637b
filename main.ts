// make.fun program/v1 entry: "One Line to Your Past Self Before That Trade"
// (u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966).
// Writes one line to /output/entry.txt for the 1-280 char single-line gate.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Past me — 10x long LUNA at $64 on UST margin: your 'stable' collateral is the liquidation; 19.5% APY wasn't a salary, it was the invoice. Close it before the group chat calls you paper hands.";

const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1 to 280 characters, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be one line: it contains a newline");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(LINE);
console.log(length);
