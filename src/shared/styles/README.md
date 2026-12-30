# Design tokens

Initial scaffold for agents, not the final manual registry. #16 selects a typed theme/token library and one canonical source that emits CSS and TS references; do not mirror values manually. Source specification: [design.md](../../../docs/design.md). Load through `src/app/styles/index.css` once; React bootstrap is not yet implemented.

- `tokens.css`: raw palette primitives and shared typography, spacing, geometry, safe area, motion.
- `themes.css`: semantic roles. Set data-theme and data-accent on document.documentElement; CSS follows system preferences automatically when theme is system or absent. Explicit light/dark overrides system. Default paper. Persistence/settings adapter is pending #10/#16/#6.
- `reset.css`, `typography.css`: baseline only; journal typography is applied by the editor/components.
- Components consume semantic --color-* and role-specific tokens, not --palette-* or --selected-* internals.
- Focus ring is offset outside the control onto a neutral or soft surface. If an indicator must be drawn inside a filled accent surface, use --color-focus-on-accent (not accent-ink).
- Reduced motion sets all duration tokens to 0ms. Future components must also avoid non-token movement when reduced motion is requested.

Technical exceptions: 100% root font, 0/auto/100% intrinsic reset, viewport units/env fallback, 768px media-query breakpoint (CSS custom properties cannot be used in media queries), 2px outline and 9999px pill in central token definitions. No exceptions in feature CSS.

Standalone contrast test: `node --test tests/design-tokens.test.mjs` (Node built-ins only, no package install). Wire into the project test gate after bootstrap; this checks declared palette pairs, not browser computed styles or all future component states.
