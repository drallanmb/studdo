# TutorSetupWizard Specification

## Overview
- **Target file:** `src/components/sites/studdo-com-br-1bb663fb/tutor-1b2befcd/TutorSetupWizard.tsx`
- **Screenshots:** setup desktop and mobile reference screenshots
- **Interaction model:** click-driven four-step wizard

## DOM Structure
Context banner followed by a bordered wizard card: four-segment progress, navigation row, centered mascot/title/subtitle, step-specific selection grid. Step 4 renders selection summary and start action.

## Source computed styles
- Main source column: max-width 768px; padding 20px 16px; overflow hidden.
- Source glass card: width 736px at desktop, padding 20px, border 1px translucent, radius 16px.
- Source title: 24px/32px, 800; subtitle 14px/20px with 16px bottom margin.
- Source subject grid: max-width 512px, 4 columns at desktop, 3 at mobile, 8px gap.
- Source card: 122px × 75.5px at desktop, 10px padding, 12px radius, 2px border, 150ms transition.

## Adapted design
- Canvas uses solar cream and restrained checker/circle decoration.
- Wizard card uses white, 3px ink border, 24–32px radius and 8px offset shadow.
- Progress segments use ink tracks and solar/coral/purple fills.
- Choices are tactile cards with real button semantics. Selected/hover states retain high contrast.
- Each choice carries a `Glyph` from `@studdo/ui`, never an emoji (`design.md` §10). Glyph tone is solar when unselected and inverts on selection.
- Uses `TudMascot` (the lion, raster art), sized 76–104px. The old owl `TutorMascot` is legacy and stays only on the landing page.
- Start action is the package `Button`; elevation uses `shadow-sd-sm/md/lg`.

## Per-State Content
- Subject (glyph): ÷ Matemática, ¶ Português, « História, µ Ciências, ° Geografia, æ Inglês, … Outro.
- Age (glyph is the first number of the range): 4–6 / pré e infantil; 7–9 / fundamental I; 10–12 / fundamental II; 13–15 / ensino médio; 16–18 / pré-vestibular.
- Depth (glyph is a fraction of the way): ¼ Básico; ½ Intermediário; ¾ Avançado.
- One glyph family per step is deliberate — it is how the step reads at a glance. Every character is inside Baloo 2, verified by measurement; see `design.md` §10.
- Review: selected subject, age and depth; optional material demo control; "Começar a estudar".

## States & Behaviors
- Selection calls the matching callback and advances after a short 180–240ms panel transition.
- Back disabled on step 1.
- Exit is a Next link to `/`.
- All buttons show visible focus outlines and pressed tactile state.

## Responsive Behavior
- Desktop: max-width 920px shell; subjects 4 columns; age cards arranged 3+2; review summary horizontal.
- Tablet: subject 3 columns.
- Mobile: 16px gutters; two-column choices; compact progress/nav; card content scrolls naturally if viewport is short.
- Breakpoints: 520px and Tailwind `md`.

