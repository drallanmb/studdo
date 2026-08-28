# Behavior sweep

- Scroll model: native document scroll; sections remain at opacity `1`, transform `none`, and position `static` throughout the desktop sweep.
- Header: no sticky or scrolled state.
- Course rail: horizontally arranged on desktop and overflow-scroll on narrow screens.
- Buttons: the source uses raised/tactile controls. The reinterpretation specifies a 4px hard bottom edge, `translateY(2px)` on active, and a visible focus ring.
- Responsive: desktop rows are roughly `988px` wide with `101px` gaps and `530px` height. At 768px the rows switch to a column with `32px` gaps. At 390px each feature occupies roughly `587–611px`.
- Motion: use small hover rotations on cards, a mascot float loop, and reveal-on-load only; respect `prefers-reduced-motion`.
- Links and CTAs are demo anchors. Course chips update `aria-pressed` and the selected course label in the hero without backend calls.
