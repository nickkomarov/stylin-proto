// Server-only utility for picking random images out of /public folders.
// Used by the styleguide to fill LookCard / ItemRec / ChapterCard with real photos.
// Implicitly server-only via node:fs — this file must not be imported from client code.

import fs from "node:fs";
import path from "node:path";

const SUPPORTED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/**
 * Read filenames in a folder under /public, filtered to supported image formats.
 * Returns an empty array if the folder doesn't exist or has no images.
 */
export function readImageFolder(relPath: string): string[] {
  const dir = path.join(process.cwd(), "public", relPath);
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => SUPPORTED_EXT.has(path.extname(f).toLowerCase()));
  } catch {
    return [];
  }
}

/** Fisher-Yates shuffle (returns a new array). */
export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Pick up to N unique items from a list (fewer if the list is shorter). */
export function pickN<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

/**
 * Convenience wrapper: pick N filenames and turn them into URL paths
 * (URL-encoded so spaces / unicode in filenames are safe).
 * Returns an array of length N where missing slots are `undefined`,
 * so consumers can fall back to placeholder backgrounds.
 */
export function pickImageUrls(folder: string, n: number): (string | undefined)[] {
  const files = readImageFolder(folder);
  const picked = pickN(files, n);
  const urls: (string | undefined)[] = new Array(n).fill(undefined);
  for (let i = 0; i < picked.length; i++) {
    urls[i] = `/${folder}/${encodeURIComponent(picked[i])}`;
  }
  return urls;
}
