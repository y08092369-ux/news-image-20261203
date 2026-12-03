// news-image-20261203 — entry program.
//
// The entry is a single illustration, entry.png, bundled in this repo.
// This program copies it, byte for byte, to the output path the grader
// expects, creating the output directory first. It uses no network and
// always writes the same bytes, so the grader's two runs agree.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repo root is the folder holding this file; the image sits beside it.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(repoRoot, "entry.png");

// The grader sets MAKEFUN_OUTPUT_DIR; without it, write to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// A positional argument overrides the full output path (handy for local runs).
const outFile = process.argv[2] ?? join(outDir, "entry.png");

mkdirSync(dirname(outFile), { recursive: true });
if (!existsSync(sourceImage)) {
  throw new Error(`news-image-20261203: bundled image missing: ${sourceImage}`);
}
copyFileSync(sourceImage, outFile);
const bytes = statSync(outFile).size;
console.log(`news-image-20261203: copied entry.png (${bytes} bytes) -> ${outFile}`);
