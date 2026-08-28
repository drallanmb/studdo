# TutorHeader Specification

## Overview
- **Target file:** `src/components/sites/studdo-com-br-1bb663fb/tutor-1b2befcd/TutorHeader.tsx`
- **Screenshot:** `docs/design-references/studdo-com-br-1bb663fb/tutor-1b2befcd/original-desktop-1440.png`
- **Interaction model:** click-driven disclosure plus time-driven timer supplied through props

## DOM Structure
Semantic header containing a home link, menu disclosure, session status actions, timer display/action and feedback button. Menu is a positioned navigation panel.

## Source computed styles
- Header: 72px height, `display:flex`, `align-items:center`, `justify-content:space-between`, padding `16px 24px`.
- Timer action: 32px height, 12px/16px type, 600 weight, pill radius, 8px 12px padding, 4px gap, 150ms color transition.
- Source menu trigger: 32×32px with 8px radius.

## Adapted design
- Cream/white header with 3px ink bottom border.
- Existing Studdo wordmark construction from the landing page.
- Timer is a compact ink-outlined capsule; primary start/pause button uses solar yellow.
- Menu and reset buttons use tactile lift/press shadows.
- Mobile hides nonessential labels while preserving accessible names.
- Icons come from `@studdo/ui` (`Icon`), not inline SVG: menu, timer, play, pause, reset, close, feedback.
- Elevation uses the three-step scale (`shadow-sd-sm/md/lg`); no raw ink hex.

## States & Behaviors
- Menu closed/open; trigger exposes `aria-expanded` and `aria-controls`.
- Timer idle/running/paused; reset appears after the timer is changed.
- Session inactive/active; active shows a clear finish action.
- Hover/active: project tactile movement, 150ms.

## Text Content
Studdo; Menu; Início; Como usar; Dúvidas; Histórico; 25:00; Focar; Pausar; Reiniciar; Finalizar sessão; Enviar feedback.

## Responsive Behavior
- Below 520px the bar keeps only timer and focus; reset and feedback move **into the menu**, not to icon-only.
- From 520px both return as icon buttons; labels appear at 760px (Focar/Pausar), 900px (Reiniciar) and 1120px (Finalizar sessão, Enviar feedback).
- Breakpoints: 520 / 760 / 900 / 1120 — the four sanctioned in `design.md` §6, replacing the six arbitrary ones this header used to carry.
- The compact rule is written mobile-first (`hidden min-[520px]:inline-flex`). A `max-[519px]:hidden` form failed on the exact boundary when the viewport width resolved fractional.

