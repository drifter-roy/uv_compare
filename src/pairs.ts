export type ImagePair = {
  id: string
  title: string
  /** Shown left of the divider. */
  left: string
  /** Shown right of the divider. */
  right: string
}

// One entry per folder in public/images. Swap `left` and `right` to change which side a photo is on.
export const PAIRS: ImagePair[] = [
  { id: '1', title: 'Pair 1', left: '/images/1/DSC00383.jpg', right: '/images/1/DSC00382.jpg' },
  { id: '2', title: 'Pair 2', left: '/images/2/DSC00374.jpg', right: '/images/2/DSC00368.jpg' },
  { id: '3', title: 'Pair 3', left: '/images/3/DSC03634.jpg', right: '/images/3/DSC03631.jpg' },
]
