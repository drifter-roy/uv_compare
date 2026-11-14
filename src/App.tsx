import { useEffect, useState } from 'react'
import { ImageCompare } from './ImageCompare.tsx'
import { Thumbnails } from './Thumbnails.tsx'
import { PAIRS } from './pairs.ts'
import './App.css'

/** Index of the pair `delta` steps away from `index`, wrapping around at both ends. */
function wrap(index: number, delta: number) {
  return (index + delta + PAIRS.length) % PAIRS.length
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const pair = PAIRS[activeIndex]

  // Left/right arrow keys step through the pairs.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Leave shortcuts like Cmd+← (browser back) alone.
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'ArrowLeft') setActiveIndex((i) => wrap(i, -1))
      if (event.key === 'ArrowRight') setActiveIndex((i) => wrap(i, 1))
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <main className="stage">
      <div className="stage__viewer">
        <ImageCompare
          leftSrc={pair.left}
          rightSrc={pair.right}
          leftAlt={`${pair.title}, left photo`}
          rightAlt={`${pair.title}, right photo`}
        />
      </div>

      <nav className="stage__nav" aria-label="Image pairs">
        <button
          type="button"
          className="stage__arrow"
          aria-label="Previous pair"
          onClick={() => setActiveIndex((i) => wrap(i, -1))}
        >
          ‹
        </button>
        <Thumbnails pairs={PAIRS} activeIndex={activeIndex} onSelect={setActiveIndex} />
        <button
          type="button"
          className="stage__arrow"
          aria-label="Next pair"
          onClick={() => setActiveIndex((i) => wrap(i, 1))}
        >
          ›
        </button>
      </nav>
    </main>
  )
}

export default App
