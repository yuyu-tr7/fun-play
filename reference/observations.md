# Homepage reference observations

Source: https://huyml.co/ — captured 2026-10-11 in the in-app browser.
Scope: card geometry, movement and layout; retain this project's name, title, white background, orange accents and five collections. Do not import the source author's portfolio, identity or paid fonts.

## Desktop (1440 × 900)

- Full-viewport stationary stage. Central card around x=525–905, y=307–609 (roughly 380 × 302).
- Previous/next cards appear at the top-right and bottom-left. More distant cards form tighter receding stacks near the edges.
- Central card almost flat, with a slight tilt. Departing cards visibly deform, with vertical sides bowing to the right.
- Metadata occupies the left 30% around y=375. Large index at x≈285, y≈730. Right descriptions are centered around x≈1150, moving vertically and fading with distance from selection.
- Source uses an infinite wheel-controlled ribbon, not a conventional horizontally moving carousel. Our implementation retains the user's long native scroll region and five collections, with repeated decorative neighbours at the ends.
- Source uses BT Grotesk Medium / F37 Bolton Trial Regular and a pale grey background. Existing system sans-serif and pure white are retained as project-specific constraints.

## Mobile (390 × 844)

- Large selection index at top-left, diagonal vertical card queue through center, selected description below center, scroll cue at bottom.
- Metadata columns disappear. The compact header stays above the scene.

## State plan

1. Center: card width 26.4vw, height 80% of width; center at viewport center; minimal rotation and zero bend.
2. Transition: scroll target enters one shared spring (stiffness 90, damping 19). Card, list and index consume the same smoothed progress.
3. Exit: card moves upward/right while the following card enters from below/left; edge bend increases away from center. Distant cards compress into a stack.
4. Hover: central card lifts by 9px with small cursor-controlled tilt, no shadow.
5. Reverse: identical path and mesh deformation in reverse.

Source screenshots: huyml-desktop.jpg and huyml-mobile.jpg. The reference initially showed a black loading stage, then loaded correctly after activation and reload; captures were taken only after rendered cards appeared.
