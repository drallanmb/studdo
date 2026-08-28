# QA report

## Automated checks

- `npx tsc --noEmit`: passed.
- `npx eslint src packages/studdo-ui/src`: passed.
- `npx next build`: passed with `/tutor` prerendered as a static route.

## Browser checks

Run against the dev server on port 3001. The Browser pane could not composite frames
in this environment, so verification was done by reading the live DOM and computed
styles rather than by screenshot.

- No console errors or warnings on any tested path.
- 1440px: no horizontal overflow. Setup fits in one viewport; the study session
  intentionally allows a short vertical scroll so the 5×5 math keypad keeps 44px targets.
- 390px: no horizontal overflow, no target under 44px.
- 320px: no horizontal overflow, no target under 44px. Reset and feedback are reachable
  through the menu.
- Header breakpoint boundary checked at 480 / 519 / 520 / 521 / 760 / 900 / 1120: the bar
  and the menu never both show the same action, and never both hide it. The header does
  not overflow at any of those widths, including the worst case (session active and timer
  changed, which puts every control on screen at once).

## Design-system conformance (measured, not eyeballed)

- **No raw ink hex.** `document.querySelectorAll('[class*="shadow-["]')` returns 0 on both
  the setup and the session screens. Elevation resolves to exactly `3px 3px 0`,
  `5px 5px 0` and `8px 8px 0` in `rgb(74, 50, 32)` — the three levels of `design.md` §4,
  reached through `shadow-sd-sm/md/lg`.
- **No emoji.** A scan of every codepoint in the route's JSX finds nothing in the emoji or
  pictograph blocks.
- **Every glyph is inside Baloo 2.** Measured per character on canvas against a deliberately
  missing font. All glyphs the route paints — `÷ ¶ « µ ° æ … ¼ ½ ¾ ! » 1 2 3 4` — come from
  the display face, so they share its weight. See the finding below.
- **Focus ring.** `solid 3px rgb(109, 74, 255)` at `outline-offset: 4px`, matching
  `design.md` §8. The route previously mixed offsets of 4px, 3px and 2px.
- **Chat surface.** `rgb(247, 244, 255)` = `--sd-lav-50`, and the tutor bubble resolves to
  white with `border-radius: 16px 16px 16px 0` — the broken corner that marks who speaks.

## Finding worth a decision

Baloo 2 covers Latin and little beyond it. Of the nine glyphs `design.md` §10 lists as the
system's set — `? ↻ ≋ ✓ + ★ → ◎ ⌁` — only `?` and `+` are actually in the font. The other
seven fall through to a system face, which contradicts the claim in that section that
glyphs "herdam peso e cor de graça". This route now uses only in-font characters, so the
landing page and the tutor no longer draw glyphs the same way. Two ways to close it: move
the landing to in-font characters too, or ship a small icon font. Not decided here.

One character was left off-system on purpose: the `→` in "Começar a estudar →", which
matches the landing's "Testar grátis →". Matching the brand's CTA was judged worth more
than the stroke weight of one arrow.

## Interactions verified

- Subject → age → depth → review → study session.
- Back and exit semantics; back disabled on step 1.
- Focus timer start, pause and reset states.
- Header menu open/close and the compact fallback actions at 320/390/519.
- Feedback dialog: opens from the menu, rating buttons at 48px, send disabled until a
  rating is picked, primary and secondary resolve to `sd-btn--primary` / `sd-btn--secondary`.
- Topic suggestions, composer submit and the delayed local Socratic response.
- Math keypad desktop visibility and mobile disclosure.

## Visual comparison

The source topology and feature hierarchy are preserved. Dark glass styling was
intentionally replaced by the Studdo pastel system: cream canvas, honey yellow, ink
outlines, offset tactile shadows, lavender/cyan/coral accents and the Tud mascot. This is
an adaptation, not a pixel-identical dark-theme clone.
