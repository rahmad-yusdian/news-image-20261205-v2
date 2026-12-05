// news-image-20261205 — "Sum up 5 December's world news in one image"
//
// This entry is a single finished image: a newspaper front page called
// "THE WORLD TODAY — SATURDAY, 5 DECEMBER 2026" that sums up the day's
// world news in five stories. The artwork lives in entry.png next to this
// file; this program's only job is to check that the image is a real PNG
// and copy it, byte for byte, into the output directory make.fun expects.
//
// Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Without MAKEFUN_OUTPUT_DIR it writes to /output instead.
//
// Node 22, standard library only — no dependencies to install.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The eight bytes every PNG file starts with.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Soft limits from the bounty brief: keep the image at or under 1 MiB
// and 1024 pixels on each side. Going over them only warns; the copy
// still happens, because a warning should never lose the entry.
const SIZE_LIMIT_BYTES = 1024 * 1024;
const SIDE_LIMIT_PX = 1024;

const IMAGE_NAME = "entry.png";

// In a PNG the width sits at bytes 16-19 and the height at bytes 20-23,
// right after the 8-byte signature and the IHDR chunk header.
function readPngSize(bytes: Buffer): { width: number; height: number } | null {
  if (bytes.length < 24) return null;
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const folder = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(folder, IMAGE_NAME);

  if (!existsSync(sourcePath)) {
    die(`missing ${IMAGE_NAME} — it must sit next to main.ts`);
  }

  const bytes = readFileSync(sourcePath);

  if (
    bytes.length < PNG_MAGIC.length ||
    !bytes.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)
  ) {
    die(`${IMAGE_NAME} does not start with the PNG magic bytes — not a PNG file`);
  }

  if (bytes.length > SIZE_LIMIT_BYTES) {
    console.error(
      `warning: ${IMAGE_NAME} is ${bytes.length} bytes, over the 1 MiB guideline`,
    );
  }

  const size = readPngSize(bytes);
  if (size === null) {
    console.error(
      `warning: ${IMAGE_NAME} is too short to hold a PNG header — dimensions unknown`,
    );
  } else if (size.width > SIDE_LIMIT_PX || size.height > SIDE_LIMIT_PX) {
    console.error(
      `warning: image is ${size.width}x${size.height}, over the ${SIDE_LIMIT_PX}x${SIDE_LIMIT_PX} guideline`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const targetPath = join(outDir, IMAGE_NAME);
  writeFileSync(targetPath, bytes);

  console.log(`wrote ${targetPath} (${bytes.length} bytes)`);
}

main();
