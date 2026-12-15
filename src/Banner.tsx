import { useState } from 'react'
import './Banner.css'

/**
 * Title bar at the top of the page, with a description that opens below it, over the page.
 * A <details> element: its <summary> (the bar) opens and closes the rest (the description).
 * - Clicking or tapping the bar, or pressing Enter or Space on it, toggles the description.
 * - With a mouse, the pointer entering the banner (the bar or the description) also opens it,
 *   and leaving closes it, whatever the state was before.
 *
 *          click / tap / Enter / Space on the bar: toggle
 *        ┌──────────────────────────────────────────┐
 *        │  ┌───────────────────────────────────┐   │
 *        │  │ mouse enters: force open          │   │
 *        │  │                                   ▼   ▼
 *   ┌──────────┐                            ┌──────────┐
 *   │  CLOSED  │                            │   OPEN   │
 *   └──────────┘                            └──────────┘
 *        ▲  ▲                                   │   │
 *        │  │ mouse leaves: force close         │   │
 *        │  └───────────────────────────────────┘   │
 *        └──────────────────────────────────────────┘
 *          click / tap / Enter / Space on the bar: toggle
 *
 * Mouse entering while open, or leaving while closed, changes nothing. Touch screens can't hover,
 * so on them only the toggle applies.
 */
export function Banner() {
  // Mirrors the <details>' open attribute. Set here when the mouse enters or leaves; the browser
  // sets the attribute itself for clicks, taps and keys, and onToggle copies it back.
  const [open, setOpen] = useState(false)

  // Only for a mouse. A tap on a touch screen also sends enter and leave, which would open and
  // close the description at once, on top of the tap's own toggle.
  function handlePointerEnter(event: React.PointerEvent) {
    if (event.pointerType === 'mouse') setOpen(true)
  }
  function handlePointerLeave(event: React.PointerEvent) {
    if (event.pointerType === 'mouse') setOpen(false)
  }

  return (
    <header
      className="banner"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <details
        className="banner__details"
        open={open}
        onToggle={(event) => setOpen(event.currentTarget.open)}
      >
        {/* Must be the first child of <details>, so it can't be wrapped in anything. */}
        <summary className="banner__bar">
          <span className="banner__title">UVIVF</span>
          <span className="banner__tick" aria-hidden="true" />
        </summary>

        {/*
          Two divs, so the description can slide open (see Banner.css). CSS can't animate a height
          from 0 to that of the content (auto), but it can animate a grid row from 0fr to 1fr:
          - the outer div is a grid with one row, which grows from 0fr (closed) to 1fr (open);
          - the inner div is the only item in that row, and cuts off what doesn't fit yet.
          The <p> can't be the item itself: its margins would still take room in a 0fr row.
        */}
        <div className="banner__description">
          <div className="banner__description-inner">
            <p>
              Ultraviolet-Induced Visible Fluorescence (UVIVF) is a photography technique. Under
              ultraviolet light, many materials glow with visible colours of their own. Move the
              divider to compare each subject under natural light with its fluorescence.
            </p>
          </div>
        </div>
      </details>
    </header>
  )
}
