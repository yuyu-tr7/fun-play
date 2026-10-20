# Fun & Play

Independent React + TypeScript + Vite + Three.js portfolio. All artwork is generated inside `src/art.ts`; no remote fonts, image CDN, or second local service is required.

## Run

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Production:

```sh
npm run build
npm run preview
```

The lockfile also supports `pnpm install --frozen-lockfile`.

## What is included

- Five scroll-linked, deformable Three.js cards with damped inertia, hover tilt, synchronized labels, direct collection navigation and difference-blended typography.
- Editable spatial type ring, user-uploadable image ASCII, live 3D duck-to-ASCII rendering, and a draggable silver particle globe. Pointer dragging and wheel zoom use OrbitControls.
- Framia concept page: upright orbiting images, title entrance, client selection, simulated connection, pinned tutorial, staged workflow, continuous reversible gallery composition, and separate ending.
- Responsive layouts, keyboard-accessible links/controls, local image processing and no upload to a server.

## Interpretation and limitations

This is a new implementation of a written brief. No original source, original imagery, font files, recording or viewport measurements were supplied. Visual fidelity to an unseen original is not claimed. See `ANIMATION_SPEC.md` for state transitions and assumptions.

Framia connection and generation are illustrative local states, not real integrations. The particle globe uses procedural land-like patterns, not a geographically accurate Earth dataset. Original visual assets and exact reference timing remain future replacement points.

## Source map

- `src/main.tsx`: navigation, homepage, experiment UI
- `src/Cards.tsx`: spring-driven deformable card meshes
- `src/Scene.tsx`: live Three.js scenes and ASCII processing
- `src/Framia.tsx`: scroll storytelling and gallery
- `src/art.ts`: locally generated artwork
- `src/style.css`: responsive visual system
