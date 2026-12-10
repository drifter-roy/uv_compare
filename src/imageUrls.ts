import type { ImagePair } from './pairs.ts'

// Kept out of pairs.ts because import.meta.env only exists in code built by Vite, and the check
// scripts import pairs.ts in plain Node.
//
// BASE_URL is the `base` option in vite.config.ts: './' in the build, so images load relative to
// the page wherever the site is hosted (e.g. https://drifter-roy.github.io/uv_compare/), and '/'
// on the dev server. It always ends with a slash.
const IMAGES = `${import.meta.env.BASE_URL}images/`

/** URL of an image in public/images. */
export function imageUrl(file: string) {
  return `${IMAGES}${file}`
}

/** URL of a pair's thumbnail: its own thumbnail if it has one, or else its natural-light photo. */
export function thumbnailUrl(pair: ImagePair) {
  return pair.thumbnail ? `${IMAGES}thumbnails/${pair.thumbnail}` : imageUrl(pair.natural)
}
