export type ImagePair = {
  id: string
  title: string
  /** Natural-light photo: left of the divider (above it for portrait photos), and used as the thumbnail. */
  natural: string
  /** UV photo: right of the divider (below it for portrait photos). */
  uv: string
}

// One entry per folder in public/images.
export const PAIRS: ImagePair[] = [
  { id: '1', title: 'Pair 1', natural: '/images/1/DSC00383.jpg', uv: '/images/1/DSC00382.jpg' },
  { id: '2', title: 'Pair 2', natural: '/images/2/DSC00374.jpg', uv: '/images/2/DSC00368.jpg' },
  { id: '3', title: 'Pair 3', natural: '/images/3/DSC03634.jpg', uv: '/images/3/DSC03631.jpg' },
]
