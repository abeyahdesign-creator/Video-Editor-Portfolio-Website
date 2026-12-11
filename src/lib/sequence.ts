import fs from "fs";
import path from "path";

const SEQUENCE_DIR = path.join(process.cwd(), "public", "sequence");
const IMAGE_EXT_REGEX = /\.(webp|png|jpe?g|avif)$/i;

/**
 * Reads and naturally sorts image sequence frames from `/public/sequence/`.
 * Supports both `frame_00_delay-0.067s.webp` and `ezgif-frame-001.png` naming.
 */
export function getSequenceFrameUrls(): string[] {
  try {
    if (!fs.existsSync(SEQUENCE_DIR)) {
      return [];
    }

    const files = fs
      .readdirSync(SEQUENCE_DIR)
      .filter((file) => IMAGE_EXT_REGEX.test(file))
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      );

    return files.map((file) => `/sequence/${file}`);
  } catch {
    return [];
  }
}
