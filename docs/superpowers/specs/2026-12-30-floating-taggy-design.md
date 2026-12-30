# Floating Taggy: the social media accounts on every page

**Status:** approved by Nico on 2026-12-30, from a clickable mockup.

**Why:** promote NFC.cool's social media accounts on every page of nfc.cool, with the mascot instead of another row of icons.

## What he does

- The full card (logo, arms, legs, sneakers) floats in a corner. Default: bottom right, bottom left in Arabic.
- Hover, tap or Enter opens him: every account from the footer in a circle around him, the gap at the top, a bubble with the account's name and handle above it.
- He can be thrown or carried into any of the four corners. The corner is kept across pages and visits.
- While the page scrolls he hides behind the edge and leans out. He comes back 3 seconds after the last scroll.
- Once per visit, when he comes back after some scrolling, he says one line: "I make films now. Want to see?" His mouth forms the sounds of the text, in every language.
- White bubble with a short tail, the site's own font.

## Constraints

- Nothing on the page waits for him: he is built when the page is idle.
- No tracking, no requests to other companies. Two storage keys, both named in the privacy policy.
- Reduced motion: no floating, no waving, no gliding, whole lines at once.
- A low screen (a phone on its side): the circle opens in the middle of the height, without its bubble.

## Approaches

- **Static module plus a processor (picked):** like the partner script; self-contained, loads late, easy to take off again.
- Theme CSS and JS: would add his weight to the render-blocking files of every page.
- The iOS app's drawing or a 3D scene: heavier, and the drawing in the app has no full card with legs.
