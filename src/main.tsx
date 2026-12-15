import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Banner } from './Banner.tsx'

// The id the page gives the app, to find it again below.
const APP_ID = 'uv-compare'

const root = createRoot(document.getElementById('root')!)

// flushSync makes React put the app on the page right away (render alone does it a little
// later), so it can be found and focused below.
flushSync(() => {
  root.render(
    <StrictMode>
      <Banner />
      <App id={APP_ID} />
    </StrictMode>,
  )
})

// Focus the app, so its arrow keys work without clicking into it first. This is the page's
// decision, not the app's: on a page with several apps, only one can have the focus.
// The app's root element is focusable (tabIndex -1).
document.getElementById(APP_ID)?.focus()
