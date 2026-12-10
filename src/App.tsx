import { useRef, useState } from 'react'
import { ImageCompare } from './ImageCompare.tsx'
import { PairNav } from './PairNav.tsx'
import { imageUrl } from './imageUrls.ts'
import { PAIRS, pairLabel } from './pairs.ts'
import './App.css'

type AppProps = {
  /** id of the app's root element, so the page can find it, e.g. to focus it. Optional. */
  id?: string
}

function App({ id }: AppProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const pair = PAIRS[activeIndex]
  const label = pairLabel(pair, activeIndex)
  // The app's root element. PairNav listens to arrow keys on it.
  const appRef = useRef<HTMLElement>(null)

  return (
    // tabIndex -1: clicking anywhere in the app focuses it (or the button clicked), so keyboard
    // shortcuts only apply to this app, not to others on the same page. -1 rather than 0 keeps
    // the whole app out of the Tab order; its buttons are reached with Tab as before.
    <main id={id} ref={appRef} className="stage" tabIndex={-1}>
      <div className="stage__viewer">
        <ImageCompare
          naturalSrc={imageUrl(pair.natural)}
          uvSrc={imageUrl(pair.uv)}
          naturalAlt={`${label} under natural light`}
          uvAlt={`${label} under UV light`}
        />
      </div>

      <PairNav
        pairs={PAIRS}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
        keyboardTarget={appRef}
      />
    </main>
  )
}

export default App
