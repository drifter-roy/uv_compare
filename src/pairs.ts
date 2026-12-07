export type ImagePair = {
  /**
   * File name in public/images of the natural-light photo: left of the divider (above it for
   * portrait photos).
   */
  natural: string
  /**
   * File name in public/images of the UV photo: right of the divider (below it for portrait photos).
   * Also identifies the pair (its React key).
   */
  uv: string
  /**
   * What the photos show, e.g. "Fluorite on quartz". Optional. Read by screen readers as the
   * thumbnail's label and in the photos' alt text.
   */
  description?: string
  /**
   * File name in public/images/thumbnails of a small copy of the natural-light photo, shown in the
   * thumbnail strip. Optional: without it, the full natural-light photo is used, which works but
   * makes the page download much more (scripts/check-thumbnails.ts warns about it).
   */
  thumbnail?: string
}

/**
 * Short label identifying a pair, used in aria-label and alt text: its description, or else its
 * position in PAIRS ("Pair 1", "Pair 2", ...).
 * An empty description counts as missing, so the label is never blank.
 */
export function pairLabel(pair: ImagePair, index: number) {
  return pair.description || `Pair ${index + 1}`
}

/** URL of an image in public/images. */
export function imageUrl(file: string) {
  return `/images/${file}`
}

/** URL of a pair's thumbnail: its own thumbnail if it has one, or else its natural-light photo. */
export function thumbnailUrl(pair: ImagePair) {
  return pair.thumbnail ? `/images/thumbnails/${pair.thumbnail}` : imageUrl(pair.natural)
}

// Every image in public/images and public/images/thumbnails must be used by exactly one pair.
// Check with: node scripts/check-pairs.ts && node scripts/check-thumbnails.ts
export const PAIRS: ImagePair[] = [
  { natural: 'DSC00299.jpg', uv: 'DSC00301.jpg', thumbnail: 'DSC00299.jpg' },
  { natural: 'DSC00308.jpg', uv: 'DSC00309.jpg', thumbnail: 'DSC00308.jpg' },
  { natural: 'DSC00314.jpg', uv: 'DSC00315.jpg', thumbnail: 'DSC00314.jpg' },
  { natural: 'DSC00321.jpg', uv: 'DSC00322.jpg', thumbnail: 'DSC00321.jpg' },
  { natural: 'DSC00324.jpg', uv: 'DSC00326.jpg', thumbnail: 'DSC00324.jpg' },
  { natural: 'DSC00368.jpg', uv: 'DSC00374.jpg', thumbnail: 'DSC00368.jpg' },
  { natural: 'DSC00382.jpg', uv: 'DSC00383.jpg', thumbnail: 'DSC00382.jpg' },
  { natural: 'DSC00389.jpg', uv: 'DSC00390.jpg', thumbnail: 'DSC00389.jpg' },
  { natural: 'DSC00399.jpg', uv: 'DSC00398.jpg', thumbnail: 'DSC00399.jpg' },
  { natural: 'DSC03627.jpg', uv: 'DSC03624.jpg', thumbnail: 'DSC03627.jpg' },
  { natural: 'DSC03634.jpg', uv: 'DSC03631.jpg', thumbnail: 'DSC03634.jpg' },
  { natural: 'DSC03636.jpg', uv: 'DSC03639.jpg', thumbnail: 'DSC03636.jpg' },
  { natural: 'DSC03662.jpg', uv: 'DSC03663.jpg', thumbnail: 'DSC03662.jpg' },
  { natural: 'DSC03664.jpg', uv: 'DSC03666.jpg', thumbnail: 'DSC03664.jpg' },
  { natural: 'DSC03669.jpg', uv: 'DSC03670.jpg', thumbnail: 'DSC03669.jpg' },
]
