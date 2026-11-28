# Rutvi Gautami — High-Motion Software Engineer Portfolio

A TechFest-caliber animated developer portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scrolling.

## High-Level Motion & Interaction Architecture
- **Cinematic Intro Preloader (`IntroPreloader.jsx`):** Boot percentage counter (`000%` -> `100%`) with an exponential clip-path curtain reveal.
- **Custom Dual-Ring Magnetic Cursor (`MagneticCursor.jsx` + `MagneticButton.jsx`):** Spring-lagged cursor halo that reacts to links/buttons, plus magnetic buttons that physically pull toward the pointer.
- **Interactive 3D Wireframe Core (`Hero3DCore.jsx`):** 60fps Canvas-projected rotating 3D icosahedron and holographic rings driven by pointer velocity.
- **Constellation Backdrop & Cursor Trail (`CanvasBackdrop.jsx` + `BackgroundOrbs.jsx`):** Z-depth starfield with pointer repulsion, constellation links, radial cursor spotlight, and glowing particle trail.
- **Cipher Scramble Text (`ScrambleText.jsx`):** Hover-activated character scramble decoding on navigation links and headers.
- **Click Shockwave (`ClickShockwave.jsx`):** Expanding neon pulse rings on pointer clicks.
- **`Ctrl+K` Command Palette (`CommandPalette.jsx`):** Quick-jump spotlight search across sections, projects, and external profiles.
- **Holographic Conic Border Beams & Scroll-Velocity Skew:** Rotating CSS `@property` conic border beams on Hero/Contact cards and velocity-linked skew momentum on the `TechMarquee`.
- **Scroll-Linked Parallax & Timeline Beam:** Hero scroll parallax, top spring scroll progress bar, animated `CountUp` metrics, dual-direction infinite `TechMarquee`, shared-element `layoutId` filter tabs, 3D tilt cards (`TiltCard.jsx`), and a scroll-drawn glowing Experience timeline beam.

## Quick Start
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.
