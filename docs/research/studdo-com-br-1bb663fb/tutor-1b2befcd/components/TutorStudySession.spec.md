# TutorStudySession Specification

## Overview
- **Target file:** `src/components/sites/studdo-com-br-1bb663fb/tutor-1b2befcd/TutorStudySession.tsx`
- **Screenshot:** `docs/design-references/studdo-com-br-1bb663fb/tutor-1b2befcd/original-session-desktop-1440.png`
- **Interaction model:** click and text-input demo interaction

## DOM Structure
Progress header, reward track, subject/mode toolbar, scrollable conversation, suggestion chips, optional math keypad, and composer with attachment/voice/send controls.

## Source layout findings
- Active session occupies the remaining viewport below the 72px header.
- Conversation is centered in a 736px-wide main column.
- Source assistant message is left aligned with mascot; suggestions sit above a 5×5 keypad.
- Composer spans the column bottom and contains attachment, text field, voice and send controls.

## Adapted design
- White workspace card with 3px ink border and 8px offset shadow on solar cream.
- XP and reward tracks are the package `Progress` (bar and segments); the trail uses solar/sky/coral/lavender.
- Messages are the package `Bubble`: white for the tutor, sky for the learner, each with one square corner marking who speaks.
- The conversation surface is `--sd-lav-50`, the same chat ground the landing hero uses. It was an untokenized `#faf8ef`, which `design.md` §2 already flagged — and cream would not work either, since a white bubble on cream shows only its border.
- Keypad uses restrained ink-outlined keys, with operator keys in lavender and primary send in solar. Purple is reserved for the focus ring.
- Composer icons (attach, voice, send) come from `@studdo/ui`, at the system stroke of 2.5 — 2.75 for send, which is all diagonals.
- Keep hierarchy calm enough for sustained study; no background animation in the typing area.

## States & Behaviors
- Topic chip populates input; keypad appends characters; delete removes one character.
- Send enabled only with non-whitespace text.
- Sending appends learner message and a local Socratic prompt after a short delay; announce updates using `aria-live`.
- Conversation mode, attachment, voice and subject change controls show small local demo notices.
- Math keypad visible for Matemática and collapsible on small screens.

## Text Content
Level 1; 40 XP; Meta da sessão; Matemática; Conversa; trocar; "Oi! Sobre [matéria], o que quer estudar hoje?"; Frações; Geometria; Equações; Porcentagem; "Digite sua resposta...".

## Responsive Behavior
- Desktop: two-column workspace with a slim progress rail and large conversation panel when space allows.
- Tablet/mobile: one column; suggestions wrap; keypad uses five columns; composer remains in document flow to avoid viewport overlap.
- 320px: icon controls remain at least 44px and labels collapse selectively; verified with no target under the 44px floor.

