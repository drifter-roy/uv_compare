import { useState } from 'react'
import type { CSSProperties, PointerEvent, SyntheticEvent } from 'react'
import './ImageCompare.css'

type ImageCompareProps = {
  leftSrc: string
  rightSrc: string
  leftAlt: string
  rightAlt: string
}

export function ImageCompare({ leftSrc, rightSrc, leftAlt, rightAlt }: ImageCompareProps) {
  // Position of the divider, as a percentage of the image width (0 = far left, 100 = far right).
  const [position, setPosition] = useState(50)
  // Width / height of the photos, read from the image once it loads (1.5 until then).
  const [ratio, setRatio] = useState(1.5)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const stageRect = event.currentTarget.getBoundingClientRect()
    const percent = ((event.clientX - stageRect.left) / stageRect.width) * 100
    setPosition(Math.min(100, Math.max(0, percent)))
  }

  function handleLoad(event: SyntheticEvent<HTMLImageElement>) {
    const { naturalWidth, naturalHeight } = event.currentTarget
    setRatio(naturalWidth / naturalHeight)
  }

  return (
    <div
      className="compare"
      onPointerMove={handlePointerMove}
      style={{ '--ratio': ratio } as CSSProperties}
    >
      {/* Bottom layer: the right image, shown in full. */}
      <img
        className="compare__image"
        src={rightSrc}
        alt={rightAlt}
        draggable={false}
        onLoad={handleLoad}
      />

      {/* Top layer: the left image, clipped so only the part left of the divider is visible. */}
      <img
        className="compare__image"
        src={leftSrc}
        alt={leftAlt}
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />

      <div className="compare__divider" style={{ left: `${position}%` }} />
    </div>
  )
}
