# CZ MD Aesthetics Handoff

## Current State

- Reconstructed the site from the client mockups as a static `index.html` / `styles.css` / `script.js` build.
- Added a more vibrant palette around the rose-gold base.
- Added GSAP-based reveal motion with reduced-motion safeguards.
- Added a background watermark treatment using the full logo asset.
- Verified the page in the in-app browser after the latest watermark change.

## Key Files

- `index.html` - page structure and content.
- `styles.css` - layout, colors, watermark placement, responsive behavior.
- `script.js` - mobile nav toggle and GSAP motion.
- `assets/headshot2.PNG` - physician portrait used in the layout.
- `assets/logo.png` - light-bg variant of the real CZ MD Aesthetics logo (cropped from the client source asset).
- `assets/logo-watermark.png` - transparent rose-gold logo used for the background watermark.
- `assets/logo-mark.png` - tighter CZ monogram crop used as the nav/footer brand mark.
- `favicon.ico` - local favicon added to remove browser 404 noise.

## Watermark Note

- Watermark uses the real client logo (`assets/logo-watermark.png`), alpha-keyed from the client mockup PNG.
- Placement is fixed-center, sized to sit behind the hero. Tune `.watermark` and `.watermark--center` in `styles.css`.
- The watermark idle yoyo opacity is set in `script.js` under the `.watermark` GSAP tween.

## How To Run Locally

From this folder:

```powershell
python -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

## What Was Verified

- Desktop viewport.
- Mobile viewport.
- Services section anchor view.
- In-app browser load after the watermark correction.

## Next Likely Terminal Tasks

1. Refine the watermark opacity/scale if the client wants it even softer or larger.
2. Replace placeholder testimonial copy with approved content.
3. Wire the contact form if the site is moving from mockup to live intake.
4. Add export or deployment packaging if you want this pushed somewhere.
