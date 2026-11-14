import { useEffect, useRef } from 'react'
import type { ImagePair } from './pairs.ts'
import './Thumbnails.css'

type ThumbnailsProps = {
  pairs: ImagePair[]
  activeIndex: number
  onSelect: (index: number) => void
}

export function Thumbnails({ pairs, activeIndex, onSelect }: ThumbnailsProps) {
  // Points at the button of the selected pair, so it can be scrolled into view.
  const activeRef = useRef<HTMLButtonElement>(null)

  // When the selection changes (e.g. with the arrow keys), make sure its thumbnail is visible.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [activeIndex])

  return (
    <ul className="thumbs">
      {pairs.map((pair, index) => {
        const isActive = index === activeIndex
        return (
          <li key={pair.id} className="thumbs__item">
            <button
              type="button"
              ref={isActive ? activeRef : undefined}
              className="thumbs__button"
              aria-label={`Show ${pair.title}`}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => onSelect(index)}
            >
              <img className="thumbs__image" src={pair.left} alt="" draggable={false} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
