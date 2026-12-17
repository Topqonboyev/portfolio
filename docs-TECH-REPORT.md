# Sand Engine — technical report

## What was added
- `js/sand-engine.js` — GPU particle engine (one THREE.Points draw call, custom GLSL).
- `vendor/three.min.js` — Three.js r149, vendored (no CDN, no build step, works on any static host).
- `style.css` §20 — canvas layer, vignette, no-WebGL fallback.
- `index.html` — 2 script tags. `script.js` — 1 guard so the old DOM particles don't run when WebGL is active.

## How it works
Each particle stores only a random seed. The vertex shader evaluates 8 formations procedurally
(dust cloud, golden spiral, sphere, vortex, sand wave, tunnel, explosion, lattice) and blends
between two of them per particle with a staggered sweep, so morphs travel across the cloud
instead of fading uniformly. Scroll position is the only input to the timeline
(section anchors -> formation pair + mix), so scrolling up reverses exactly.
Timeline: hero dust -> vortex -> tunnel (MacBook transition) -> spiral (About)
-> lattice -> explosion -> wave (Skills -> Projects) -> sphere (Contact).

## Interaction
Mouse repels particles with screen-space falloff and eases back; holding the button attracts.
Camera parallax follows the pointer; a slow camera drift follows overall scroll progress.
Depth of field is faked in the shader (size/alpha by distance from the focus plane).

## Performance
22k particles desktop / 7k mobile or <=4 cores; DPR cap 2 / 1.5; brightness normalised by count.
Adaptive quality sheds particles, then resolution, if frame time stays >26 ms.
Loop stops when the tab is hidden; reduced-motion renders only on scroll (no continuous loop).
Context-loss handling, full disposal via `SandEngine.destroy()` on pagehide, ResizeObserver
re-measures section anchors after layout shifts.
