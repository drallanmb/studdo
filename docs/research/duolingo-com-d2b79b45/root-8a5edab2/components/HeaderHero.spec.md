# HeaderHero specification

## Overview
- Target: `src/components/sites/duolingo-com-d2b79b45/root-8a5edab2/HeaderHero.tsx`
- Screenshot: `docs/design-references/duolingo-com-d2b79b45/root-8a5edab2/original-desktop-1440.png`
- Interaction: click-driven course chips plus anchor CTAs.

## Structure and styles
- Outer header: minimum `900px` on desktop, white/cream background, overflow hidden, dark 3px bottom border.
- Topbar: max width `1180px`, 28px vertical padding, brand left and locale button right.
- Hero grid: max width `1100px`, two equal columns, `64px` gap, vertically centered; stack below `820px`.
- Heading: original Portuguese copy, max `580px`, `clamp(2.5rem,5vw,4.75rem)`, 0.94 line height, dark ink.
- Buttons: uppercase, 3px ink border, 4px hard shadow, 12px radius; yellow primary, white secondary.
- Visual: `SunnyMascot` centered inside an intentionally obvious image placeholder with label and corner marks.
- Course rail: full-width top border, horizontal list of icon chips; overflow-x auto on mobile.

## States
- Course chip: selected state uses yellow fill and `aria-pressed=true`; unselected uses cream.
- Hover: `translateY(-2px)`; active: `translateY(2px)` and smaller shadow.
- Focus: 3px outline with 3px offset.

## Copy
- Brand: `SOLAR`
- Heading: `Aprender pode ser o ponto alto do seu dia.`
- Supporting: `Lições curtas, metas claras e uma dose diária de coragem para continuar.`
- CTAs: `COMEÇAR AGORA`, `JÁ TENHO UMA CONTA`
- Courses: Inglês, Xadrez, Espanhol, Francês, Música, Matemática.

## Responsive
- 1440: two columns, mascot left and copy right, hero content about 620px tall.
- 768: stacked with copy first, visual second.
- 390: compact logo, locale becomes `PT-BR`, full-width CTAs.
