# Form studies — Asciify

Run `npm install` and `npm run dev`. Production build: `npm run build`.

Official Asciify source: https://canvasui.dev/r/asciify-react.json
Reference: https://canvasui.dev/docs/components/asciify

Move the pointer over the photograph to reveal the ASCII lens. Controls change character set, radius, glyph scale, full-image coverage, and photograph. Images use the same Unsplash sources as the official demo and require network access.

The component uses native HTML-in-canvas when supported and its bundled capture fallback otherwise. WebGL2 is required. Canvas UI is distributed under MIT + Commons Clause; see its website for terms.

Previous Liquid and ASCII Object components are retained but not loaded.
