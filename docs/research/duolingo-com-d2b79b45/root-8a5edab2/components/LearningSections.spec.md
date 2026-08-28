# LearningSections specification

## Overview
- Target: `src/components/sites/duolingo-com-d2b79b45/root-8a5edab2/LearningSections.tsx`
- Screenshot: desktop and mobile source captures.
- Interaction: static content with decorative hover motion.

## Structure and styles
- Wrapper: cream background, `96px` vertical padding.
- Four rows: max width `1080px`, min-height `500px`, two columns, `80px` gap, alternating visual side.
- Text title: lowercase visual style, `clamp(2.2rem,4vw,4rem)`, 0.95 line height, dark ink.
- Paragraph: max `520px`, 19px/1.55, muted ink.
- Eyebrow: uppercase mono-like label in a bordered yellow tag.
- Visual: reusable `ArtPlaceholder`, 430×330 desktop, 100% width mobile, unique labels and simple CSS decorations.

## Content
1. `leve. vibrante. eficiente.` — practice that fits into a crowded routine.
2. `feito com método` — explain progress, repetition, and useful feedback.
3. `vontade de voltar` — streaks, small wins, and Sunny reminders.
4. `no seu próprio ritmo` — adaptable paths and personalized challenge.

## States
- Visual hover: rotate from its alternating ±1.2deg base toward 0deg and translateY(-6px), 180ms.
- Focus-within: ink outline.

## Responsive
- 1440: alternating `row` / `row-reverse`, min-height 500px.
- 768 and 390: all rows stack text then visual, 32px gap, 72px between rows.
