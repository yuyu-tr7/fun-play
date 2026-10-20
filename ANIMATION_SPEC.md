# Animation plan and assumptions

No original source, imagery, typeface or reference recording was supplied. This is an original working interpretation, not a verified reproduction. Desktop review target: 1440 × 900; responsive mobile layout also provided.

| Section | Start → transition → end | Driver |
|---|---|---|
| Home | First card centered → damped translation, depth, rotation, edge deformation and fade → fifth card centered | Scroll across 480vh; spring stiffness 90, damping 19 |
| Card hover | Rest → lift and pointer tilt → spring return | Mouse |
| Type ring | Circular upright glyph planes → rotation and orbit → continuous ring | Time, drag, controls |
| Image ASCII | Local generated image → luminance sampled text → adjustable density/contrast | Input, pointer |
| Duck ASCII | Procedural 3D duck → live WebGL render sampled as glyphs → orbitable ASCII duck | Time, drag, controls |
| Globe | Silver particle sphere → orbit/zoom → adjusted view | Time, drag, wheel |
| Framia intro | Upright orbiting artworks + flipped title → title settles → scroll exit | Time + scroll |
| Install | Client selection → simulated connection → connected demo state | Click |
| Tutorial | Stable stage → cursor traverses select/connect/create → complete preview | Scroll, 220vh |
| Workflow | Codex → pointer click → connecting line → generation → result | Scroll, 260vh |
| Gallery | One full artwork holds → same DOM artwork scales into center → surrounding works spread | Scroll, 260vh, reversible |
| Ending | Gallery completes → independent white closing screen | Scroll |

Framia installation and workflow are explicitly illustrative. No external client connection is claimed. All artwork is generated locally. Reference-specific timings, original typography, photographs, exact geometry and geographic globe data remain unavailable.
