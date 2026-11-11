# 3D Render of a Microscope

A web showcase of a 3D render of a microscope. The model was rendered in
**Blender (EEVEE)** as a 180-frame 2.39:1 turntable in a dark reflective infinity
studio, then presented with an interactive 3D preview.

## Pages
- **`index.html`** — a slow, smooth turntable with a *Preview in 3D* button.
- **`preview.html`** — a drag-to-rotate 3D inspector (with inertia + idle auto-spin).

## Files
- `cinema.css` / `cinema.js` — styles and the frame-player
- `assets/scrub/` — 180 turntable frames (WebP, ~1600px)
- `assets/hero.png` — poster / reduced-motion fallback

## Run locally
```bash
python -m http.server 8000
# then open http://localhost:8000/
```

Built with Blender + Claude Code.
