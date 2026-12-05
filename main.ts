// news-image-20261205-v2 entry (Node 22, standard library only).
//
// The image is the entry.png beside this file: a newspaper front page,
// "THE WORLD TODAY — SATURDAY, 5 DECEMBER 2026", summing up 5 December 2026's
// world news in five stories plus an ALSO strip. This program copies it to
// /output/entry.png. The gate takes a whole PNG or JPEG of at most 1 MiB and
// 1024 by 1024 pixels, and the judge sees exactly the bytes copied.
//
// The program is a pure copy — no network, no clock, no randomness — so both
// grader runs write byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(outputDir, 'entry.png');

// Read the entry once, then validate before anything is written: the file
// must exist and start with the PNG magic bytes, so a missing or corrupt
// entry fails loudly instead of producing a bad output.
if (!existsSync(source)) {
  console.error(`entry.png not found at ${source.pathname}`);
  process.exit(1);
}
const bytes = readFileSync(source);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((v, i) => bytes[i] === v);
if (!isPng) {
  console.error('entry.png is not a PNG file');
  process.exit(1);
}

// Write exactly the validated bytes, so the output is byte-identical to the
// entry that passed the check above. Create the output directory first so a
// missing directory cannot fail the write.
mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, bytes);
console.error(`copied ${bytes.length} bytes to ${destination}`);

// Local sanity check: warn on stderr when the picture breaks the gate's
// limits (over 1 MiB, or over 1024 by 1024 pixels). The check only reads the
// validated bytes; it never changes what gets copied.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (bytes.length > 1048576) console.error(`entry.png is ${bytes.length} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
