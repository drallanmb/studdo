# Output plan

- Source: `https://www.studdo.com.br/tutor`
- Destination: `/tutor` via `src/app/tutor/page.tsx`
- App root: repository root
- Site key: `studdo-com-br-1bb663fb`
- Page key: `tutor-1b2befcd`
- Components: `src/components/sites/studdo-com-br-1bb663fb/tutor-1b2befcd/`
- Research: `docs/research/studdo-com-br-1bb663fb/tutor-1b2befcd/`
- Screenshots: `docs/design-references/studdo-com-br-1bb663fb/tutor-1b2befcd/`
- Assets: no external assets; reuse the original project mascot component and CSS-built glyphs.

## Adaptation contract

Preserve the information architecture and interaction model of the public Studdo tutor: persistent header with focus timer, four-step session setup, a study-session view, menus, feedback, progress, suggestion chips, and a math keypad. Translate all visual styling into the existing Solar/Studdo system already used by `/`: cream canvas, solar yellow, black 3px outlines, offset shadows, bright cyan/coral/purple accents, rounded-but-structural surfaces, and heavy display type.

The implementation is a frontend demo. Real AI responses, authentication, uploads, persistence, audio, and backend session history remain out of scope. Interactive controls must expose honest demo behavior and accessible labels.

## Existing routes and files

- Preserve `/` and all existing Studdo and Duolingo namespaces.
- Do not replace `src/app/page.tsx`, `src/app/layout.tsx`, or existing component trees.
- Reuse the existing global tokens and `TutorMascot`; no shared foundation change is required.

