import { useEffect, useRef } from 'react'
import { thumbnailUrl } from './imageUrls.ts'
import { pairLabel } from './pairs.ts'
import type { ImagePair } from './pairs.ts'
import { wrapIndex } from './wrapIndex.ts'
import './PairNav.css'

type PairNavProps = {
  pairs: ImagePair[]
  activeIndex: number
  onSelect: (index: number) => void
}

/** Previous/next buttons around a scrollable strip of thumbnails, one per pair. */
export function PairNav({ pairs, activeIndex, onSelect }: PairNavProps) {
  // Points at the thumbnail of the selected pair, so it can be scrolled into view.
  const activeRef = useRef<HTMLButtonElement>(null)

  // When the selection changes (e.g. with the arrow keys), make sure its thumbnail is visible.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [activeIndex])

  return (
    <nav className="pair-nav" aria-label="Image pairs">
      <button
        type="button"
        className="pair-nav__arrow"
        aria-label="Previous pair"
        onClick={() => onSelect(wrapIndex(activeIndex, -1, pairs.length))}
      >
        {/* U+2039 SINGLE LEFT-POINTING ANGLE QUOTATION MARK (‹), not a less-than sign (<) or part of a tag */}
        ‹
      </button>

      <ol className="pair-nav__thumbs">
        {pairs.map((pair, index) => {
          const isActive = index === activeIndex
          return (
            <li key={pair.uv} className="pair-nav__item">
              <button
                type="button"
                ref={isActive ? activeRef : undefined}
                className="pair-nav__thumb"
                aria-label={`Show ${pairLabel(pair, index)}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => onSelect(index)}
              >
                <img
                  className="pair-nav__image"
                  src={thumbnailUrl(pair)}
                  alt=""
                  draggable={false}
                />
              </button>
            </li>
          )
        })}
      </ol>

      <button
        type="button"
        className="pair-nav__arrow"
        aria-label="Next pair"
        onClick={() => onSelect(wrapIndex(activeIndex, 1, pairs.length))}
      >
        {/* U+203A SINGLE RIGHT-POINTING ANGLE QUOTATION MARK (›), not a greater-than sign (>) or part of a tag */}
        ›
      </button>
    </nav>
  )
}
