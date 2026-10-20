# Browser verification — 2026-10-11

- TypeScript checking and Vite production build completed successfully.
- Viewed all four live experiments in the browser; no console errors were reported during the sampled checks.
- Edited the ring text to `HELLO WORLD •` and verified the rendered glyphs changed.
- Confirmed live duck ASCII output contains continuously rendered text from the Three.js scene; corrected its sampling aspect ratio and stage background after visual inspection.
- Visually inspected image ASCII and silver particle sphere.
- Framia: selected Claude and activated the simulated connection; verified `Claude is connected` and the disconnect action.
- Scrolled the pinned tutorial from canvas selection through connection and artwork generation.
- Scrolled the workflow from idle nodes through connecting lines and completed result.
- Gallery: inspected main artwork at scale 1, scale 0.684274, and the fully expanded composition; reverse scrolling restored scale 1. The main image is one persistent DOM element.
- Inspected homepage at 390 × 844: document width and viewport width were both 390, with no horizontal overflow.
- Desktop review included 1440 × 900 and the current app viewport. Saved `preview.jpg`.

Not verified: fidelity against original reference footage (not supplied), real Framia/client integration (deliberately simulated), every browser/device, and user image file-upload selection. Pointer orbit uses Three.js OrbitControls but was not exhaustively gesture-tested on mobile hardware.
