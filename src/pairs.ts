export type ImagePair = {
  /**
   * File name in public/images of the natural-light photo: left of the divider (above it for
   * portrait photos), and used as the thumbnail.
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

// Every image in public/images must be used by exactly one pair.
// Check with: node scripts/check-pairs.ts
export const PAIRS: ImagePair[] = [
  { natural: 'DSC00299.jpg', uv: 'DSC00301.jpg' },
  { natural: 'DSC00308.jpg', uv: 'DSC00309.jpg' },
  { natural: 'DSC00314.jpg', uv: 'DSC00315.jpg' },
  { natural: 'DSC00321.jpg', uv: 'DSC00322.jpg' },
  { natural: 'DSC00324.jpg', uv: 'DSC00326.jpg' },
  { natural: 'DSC00368.jpg', uv: 'DSC00374.jpg' },
  { natural: 'DSC00382.jpg', uv: 'DSC00383.jpg' },
  { natural: 'DSC00389.jpg', uv: 'DSC00390.jpg' },
  { natural: 'DSC00399.jpg', uv: 'DSC00398.jpg' },
  { natural: 'DSC03627.jpg', uv: 'DSC03624.jpg' },
  { natural: 'DSC03634.jpg', uv: 'DSC03631.jpg' },
  { natural: 'DSC03636.jpg', uv: 'DSC03639.jpg' },
  { natural: 'DSC03662.jpg', uv: 'DSC03663.jpg' },
  { natural: 'DSC03664.jpg', uv: 'DSC03666.jpg' },
  { natural: 'DSC03669.jpg', uv: 'DSC03670.jpg' },
]
