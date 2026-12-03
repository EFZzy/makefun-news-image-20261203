// World news in one image — entry for make.fun bounty news-image-20261203.
// Node 22, standard library only. The image is rendered from news.json by
// render.py (a local build step, not part of this program) and shipped here
// as entry.png; this program copies it to the grader's output directory.
// The copy is byte-for-byte, so two runs in the sandbox write identical
// bytes, as the rules require. No network, no secrets, no dependencies.
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SRC = new URL('./entry.png', import.meta.url);
const DEST = join(OUT_DIR, 'entry.png');

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);

// Local gate self-check: the file must be a whole PNG of at most 1 MiB and
// at most 1024 x 1024 pixels. Anything past a limit is reported on stderr
// so a local run shows it before submission; the copy above still happens.
const bytes = statSync(DEST).size;
const head = readFileSync(DEST).subarray(0, 33);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((b, i) => head[i] === b);
const width = isPng ? head.readUInt32BE(16) : -1;
const height = isPng ? head.readUInt32BE(20) : -1;
const problems: string[] = [];
if (!isPng) problems.push('entry.png is not a PNG');
if (bytes > 1048576) problems.push(`entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024) problems.push(`entry.png is ${width}x${height} px (max 1024x1024)`);
if (problems.length > 0) {
  for (const p of problems) console.error(`gate: ${p}`);
  process.exitCode = 1;
} else {
  console.error(`ok: entry.png ${bytes} bytes, ${width}x${height} px -> ${DEST}`);
}
