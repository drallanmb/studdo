# Visual QA

- Production build screenshots captured at 1440×900 and 390×844 viewports.
- Desktop and mobile routes render without horizontal overflow.
- `lang=pt-BR`, one `h1`, ordered section headings, semantic `main`, and skip link verified.
- Keyboard: first Tab target is `Pular para o conteúdo`.
- Course selector: `aria-pressed` switches correctly and the `aria-live` region announces the selected course.
- Responsive footer: five desktop columns, one mobile column.
- Console finding in Chrome development mode was limited to a browser-extension-added `cz-shortcut-listen` body attribute; production output and application code are unaffected.
- Remaining intentional difference: all proprietary artwork, logo, badges, and text were replaced by original copy, CSS illustrations, and editable image placeholders.
