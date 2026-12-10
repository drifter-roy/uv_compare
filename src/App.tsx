import { useEffect, useState } from 'react'
import { ImageCompare } from './ImageCompare.tsx'
import { PairNav } from './PairNav.tsx'
import { imageUrl } from './imageUrls.ts'
import { PAIRS, pairLabel } from './pairs.ts'
import { wrapIndex } from './wrapIndex.ts'
import './App.css'

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const pair = PAIRS[activeIndex]
  const label = pairLabel(pair, activeIndex)

  // Left/right arrow keys step through the pairs, anywhere on the page.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Leave shortcuts like Cmd+← (browser back) alone.
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'ArrowLeft') setActiveIndex((i) => wrapIndex(i, -1, PAIRS.length))
      if (event.key === 'ArrowRight') setActiveIndex((i) => wrapIndex(i, 1, PAIRS.length))
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <main className="stage">
      <div className="stage__viewer">
        <ImageCompare
          naturalSrc={imageUrl(pair.natural)}
          uvSrc={imageUrl(pair.uv)}
          naturalAlt={`${label} under natural light`}
          uvAlt={`${label} under UV light`}
        />
      </div>

      <PairNav pairs={PAIRS} activeIndex={activeIndex} onSelect={setActiveIndex} />
    </main>
  )
}

export default App
