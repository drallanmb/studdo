# Page topology

1. **Tutor header** — fixed-height flow header, persistent across setup and study states. Contains Studdo home link, compact menu, focus timer, optional finish-session action, and feedback entry point.
2. **Context banner** — daily challenge on wider screens; free-session notice on compact screens. Static for the demo.
3. **Setup wizard** — centered card with segmented progress, back/exit controls and four click-driven states:
   - Subject selection (7 cards)
   - Age selection (5 cards)
   - Depth selection (3 cards)
   - Review and start
4. **Study session** — replaces the wizard after start. Includes level/XP progress, collection progress, subject bar, assistant message, topic suggestions, math keypad and composer.
5. **Overlay UI** — header menu and feedback dialog. Click-driven, modal semantics where appropriate.

The source is a single-viewport application (`100dvh`) with no meaningful page-scroll animation or sticky section switching. The adaptation may scroll vertically on short mobile screens rather than clipping content.

