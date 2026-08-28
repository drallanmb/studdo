# Behaviors

## Interaction model

- Setup wizard: click-driven. Selecting an option advances after a short transition. Back returns one step without clearing later choices unless a new option replaces them.
- Timer: click-driven plus time-driven. Starts at 25:00, counts down once per second, pauses/resumes, and resets.
- Header menu: click-driven disclosure. Closes when its close control or a menu item is used.
- Feedback: click-driven modal. Rating enables the send action; submitting shows a local thank-you state only.
- Study session: click-driven demo. Topic chips and keypad populate the composer. Sending creates a user message and a scripted Socratic reply. Upload and voice controls explain that they are demo controls.
- Hover: source cards scale to 1.03 over 150ms and active state scales to 0.97. Adaptation uses the project tactile lift/press pattern instead.
- Motion: setup panels fade/slide between steps; respect `prefers-reduced-motion` through existing global rules.

## Source state inventory

- Step 1: "Qual matéria vamos estudar?" / seven subject choices.
- Step 2: "Qual a idade do aluno?" / five age ranges.
- Step 3: "Qual nível de profundidade?" / Básico, Intermediário, Avançado.
- Step 4: "Tudo certo, vamos começar!" / summary, optional material, primary start button.
- Active session: XP and six-piece reward progress, subject/mode bar, greeting, suggestion chips, 5×5 math keypad, attachment/voice/send controls.

## Responsive findings

- Source desktop card max-width is 736px inside a 768px main column; header is 72px tall.
- Source subject grid is 4 columns above the small breakpoint and 3 columns at 390px.
- At 390×844 the mobile card is full-width with 16px outer gutters, subject choices are 3 columns, header actions compress, daily challenge is replaced by the free-session notice, and the feedback trigger sits above the bottom safe area.
- Adaptation target widths: 320px, 768px, 1024px, and 1440px. Mobile uses two columns for more readable tactile cards, desktop uses four for subjects and structured two/three-column grids for later steps.

