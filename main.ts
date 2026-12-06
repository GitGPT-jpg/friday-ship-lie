// SPDX-License-Identifier: MIT
// make.fun entry: The Friday Ship Lie-Off
// Writes a single line (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir() {
  const raw = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return isAbsolute(raw) ? resolve(raw) : resolve(scriptDir, raw);
}

// The lie: small diff, green tests, and the Friday-night trick of
// outsourcing the consequences to a future self who does not exist yet.
const LINE =
  "It's only six lines, the tests are green, and if it breaks, Monday-me is a whole different person with a fresh coffee.";

const MAX_CHARS = 140;

function main() {
  const line = LINE.trim();
  // Count characters as code points, matching how a UTF-8 gate counts text.
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${charCount}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${outPath} (${charCount} chars): ${line}`);
}

main();
