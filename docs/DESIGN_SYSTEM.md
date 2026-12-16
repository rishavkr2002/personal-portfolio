# Design System

## Visual Direction
- **Primary Mode**: Dark-first deep navy/charcoal (`#060913` canvas, `#0b1120` elevated surface, glassmorphic cards with subtle hairline borders).
- **Light Mode**: Clean slate-alabaster (`#f8fafc` canvas, `#ffffff` cards, `#0f172a` ink) toggled via the navbar button and persisted in `localStorage`.
- **Accent Palette**: Electric Blue (`#3b82f6`) to Violet (`#8b5cf6`) used selectively for primary actions, active navigation pill, and key display highlights.

## Typography
- **Display**: `Plus Jakarta Sans`
- **Body**: `Inter`
- **Monospace / Metadata**: `JetBrains Mono`

## Accessibility & Motion
- `MotionConfig reducedMotion="user"` and CSS `@media (prefers-reduced-motion: reduce)` disable non-essential motion for users who prefer reduced motion.
- Keyboard focus-visible outlines, Escape-key modal dismissal, semantic landmarks, and skip-to-content navigation are built in.
