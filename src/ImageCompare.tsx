import { useState } from 'react'
import type { CSSProperties, PointerEvent, SyntheticEvent } from 'react'
import './ImageCompare.css'

type ImageCompareProps = {
  /** Natural-light photo: shown left of the divider, or above it for portrait photos. */
  naturalSrc: string
  /** UV photo: shown right of the divider, or below it for portrait photos. */
  uvSrc: string
  naturalAlt: string
  uvAlt: string
}

export function ImageCompare({ naturalSrc, uvSrc, naturalAlt, uvAlt }: ImageCompareProps) {
  // Position of the divider, as a percentage along the frame:
  // 0 = far left (or top), 100 = far right (or bottom).
  const [position, setPosition] = useState(50)
  // Width / height of the photos, read from the image once it loads (1.5 until then).
  const [ratio, setRatio] = useState(1.5)

  // Portrait photos (taller than wide) get a horizontal divider. Square and landscape get a vertical one.
  const isPortrait = ratio < 1

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const percent = isPortrait
      ? ((event.clientY - rect.top) / rect.height) * 100
      : ((event.clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, percent)))
  }

  function handleLoad(event: SyntheticEvent<HTMLImageElement>) {
    const { naturalWidth, naturalHeight } = event.currentTarget
    setRatio(naturalWidth / naturalHeight)
  }

  // inset(top right bottom left): cut the top photo off at the divider, from the right or from the bottom.
  const clipPath = isPortrait
    ? `inset(0 0 ${100 - position}% 0)`
    : `inset(0 ${100 - position}% 0 0)`

  return (
    <div
      className={isPortrait ? 'compare compare--portrait' : 'compare compare--landscape'}
      onPointerMove={handlePointerMove}
      style={{ '--ratio': ratio } as CSSProperties}
    >
      {/* Bottom layer: the UV photo, shown in full. */}
      <img
        className="compare__image"
        src={uvSrc}
        alt={uvAlt}
        draggable={false}
        onLoad={handleLoad}
      />

      {/* Top layer: the natural-light photo, clipped so only the part before the divider is visible. */}
      <img
        className="compare__image"
        src={naturalSrc}
        alt={naturalAlt}
        draggable={false}
        style={{ clipPath }}
      />

      <div
        className={
          isPortrait
            ? 'compare__divider compare__divider--portrait'
            : 'compare__divider compare__divider--landscape'
        }
        style={isPortrait ? { top: `${position}%` } : { left: `${position}%` }}
      />
    </div>
  )
}
