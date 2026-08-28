# TutorExperience Specification

## Overview
- **Target file:** `src/components/sites/studdo-com-br-1bb663fb/tutor-1b2befcd/TutorExperience.tsx`
- **Screenshots:** all final setup and session screenshots in the page reference directory
- **Interaction model:** client-side orchestration

## Responsibilities

- Own the four-step wizard state and selected subject, age and depth.
- Replace the wizard with the study session after confirmation.
- Own the 25-minute timer and pass its controlled state to `TutorHeader`.
- Render the accessible feedback dialog and transient local notices.
- Preserve the Solar/Studdo page canvas and decorations around both states.

## States & Behaviors

- Timer ticks every second only while active; zero stops it and announces a pause.
- Wizard selections advance 1 → 2 → 3 → 4; back clamps at step 1.
- Starting requires all three selections.
- Finishing returns to the completed review; changing subject returns to step 1.
- Feedback requires a 1–5 rating before local submission.
- Notices auto-dismiss after 4.2 seconds and may be dismissed manually.

## Responsive Behavior

The wrapper supplies responsive page gutters and keeps all decorative layers pointer-inert. Child components own their detailed responsive layouts. The overall page must have no horizontal overflow at 320px, 390px, 768px, 1024px or 1440px.
