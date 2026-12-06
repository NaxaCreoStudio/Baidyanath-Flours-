# Baidyanath Flours — Cinematic Website

A premium, responsive Next.js experience featuring a procedural Three.js flour pack, floating grain particles, GSAP motion, and Atta / Besan / Maida product storytelling.

## Run locally
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Production
- Build command: `npm run build`
- Netlify: use the official Next.js Runtime plugin / Next.js framework detection. Do not force a static export; this site uses the Next.js app router.
- Deploy from the repository root.

## Important concept note
The Baidyanath Flours identity and packaging visuals in this project are original concept designs, not verified official brand assets. Replace the concept packaging, logo, product claims, address, contact details and legal information with approved business materials before public commercial launch.

## Motion and performance
- Three.js scene is generated procedurally; no external 3D model download is required.
- Particle count is capped at 4,200 and device pixel ratio at 1.8.
- GSAP scroll effects respect the page's reduced-motion stylesheet.
