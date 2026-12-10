import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { thumbnailUrl } from './imageUrls.ts'
import { pairLabel } from './pairs.ts'
import type { ImagePair } from './pairs.ts'
import { wrapIndex } from './wrapIndex.ts'
import './PairNav.css'

type PairNavProps = {
  pairs: ImagePair[]
  activeIndex: number
  onSelect: (index: number) => void
  /**
   * Element whose arrow keys step through the pairs: the left/right keys work while it, or
   * anything inside it, has the focus. Usually the app's root, made focusable with tabIndex -1.
   */
  keyboardTarget: RefObject<HTMLElement | null>
}

/** Previous/next buttons around a scrollable strip of thumbnails, one per pair. */
export function PairNav({ pairs, activeIndex, onSelect, keyboardTarget }: PairNavProps) {
  // Points at the thumbnail of the selected pair, so it can be scrolled into view.
  const activeRef = useRef<HTMLButtonElement>(null)

  // Left/right arrow keys step through the pairs. Key presses only reach keyboardTarget while
  // the focus is inside it, so other apps on the same page keep their arrow keys.
  useEffect(() => {
    const target = keyboardTarget.current
    if (!target) return
    function handleKeyDown(event: KeyboardEvent) {
      // Leave shortcuts like Cmd+← (browser back) alone.
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'ArrowLeft') onSelect(wrapIndex(activeIndex, -1, pairs.length))
      if (event.key === 'ArrowRight') onSelect(wrapIndex(activeIndex, 1, pairs.length))
    }
    target.addEventListener('keydown', handleKeyDown)
    return () => target.removeEventListener('keydown', handleKeyDown)
  }, [keyboardTarget, activeIndex, pairs.length, onSelect])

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
