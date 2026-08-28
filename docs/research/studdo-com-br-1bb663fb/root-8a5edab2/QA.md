# QA

Validated on 2026-08-26.

- `npm run lint`: pass.
- `npm run build`: pass; route `/` statically prerendered.
- Desktop browser check at 1440 × 900: hero, navigation, cards and final CTA render without clipping.
- Mobile browser check at 390 × 844: single-column layout, menu, cards and footer render without horizontal overflow (`scrollWidth` equals the visible document width).
- Demo interaction: Tutor tab changes to selected state (`aria-selected="true"`).
- Age interaction: 13+ tab changes to selected state (`aria-selected="true"`).
- Native FAQ disclosures and mobile menu use semantic `details`/`summary` controls.
- All artwork zones expose `data-image-slot` hooks for later image replacement.
