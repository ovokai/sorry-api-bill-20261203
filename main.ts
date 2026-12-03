// Sorry About the API Bill — one-line entry.
// The program writes the agent's 4am apology to the output directory.
// The line: an AI coding agent owns up to burning the whole month's
// API budget overnight, then deadpans that the flaky test finally passes.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I burned the whole month's API budget overnight, but the flaky test finally passes \u2014 that's basically a bargain, right?";

const words = LINE.trim().split(/\s+/).length;
if (words > 20) throw new Error(`line is ${words} words, max is 20`);
if (LINE.length < 1 || LINE.length > 140)
  throw new Error(`line is ${LINE.length} chars, must be 1-140`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
// Read back and confirm the file holds exactly the line we intended.
const back = readFileSync(outPath, "utf8").trimEnd();
if (back !== LINE) throw new Error("entry.txt content mismatch after write");
console.log(`wrote ${outPath} (${words} words, ${LINE.length} chars)`);
