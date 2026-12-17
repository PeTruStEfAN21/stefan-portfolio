# Ștefan Petru-Stoiciu — 3D Interactive Engineering Portfolio

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/PeTruStEfAN21/stefan-portfolio)

Portofoliu personal **3D Scrollytelling** futurist & minimalist, construit cu **React 19, TypeScript, Three.js (GLSL Custom Shaders + UnrealBloom HDR)** și **Tailwind CSS v4**.

## Ce include

- **Motor 3D WebGL în timp real (`SpatialEngine.ts` + `formations.ts`)**:
  - **5.400 de particule GPU** animate prin custom GLSL shaders care se metamorfozează fluid între **12 sculpturi 3D matematice și arhitecturale** (Geodesic Core, Kalman Double-Helix, Isometric Production Strata, Synaptic Torus Knot, WAVEZ Galaxy + RFID Gate, 4D Tensor Hypercube, Echo Acoustic Harmonic Wave, UBC Monolith, SIDEOUT Tactical Stadium, Loki Hex Solar Lattice, Zenith Astrolabe, Singularity Event Horizon).
  - Nucleu holografic cu **Fresnel Rim Shader**, cușcă wireframe, inele giroscopice și post-procesare **ACES Filmic + UnrealBloom**.
  - Câmp magnetic 3D interactiv la cursor + mod **3D Orbit (360°)** pentru rotire și zoom liber cu mouse-ul.
- **Coregrafie Scroll-Locked pe 12 Capitole (`Stage Lock` / `Free`)**:
  - Scroll-ul avansează controlat prin capitolele poveștii și prin galeria celor 6 proiecte flagship (cu comutator instant `Stage Lock` <-> `Free` în HUD).
- **Toate cele 14 proiecte reale indexate**:
  - **6 Flagships 3D dedicate**: `WAVEZ` (HACKSTAGE 2026), `PetruAI`, `Echo` (Accessibility Hackathon), `UBC.ro` (2025–2026), `SIDEOUT — Volleyball Manager`, `Loki Energy & Negotiator`.
  - **Arhiva completă filtrabilă (14 sisteme)**: include și `Crewd`, `Loki Negotiator`, `ALaCarteOS`, `GhostBackend`, `Web Technology Detector`, `Universal Workflow`, `ANK Dark Streetwear` și `Systems Lab (Robotics, Oracle 3NF DBMS & AutoCAD 3D)`.
  - Modal interactiv de arhitectură și studiu de caz pentru fiecare proiect + Terminal `Ctrl+K` (`neofetch`, fuzzy search) + **Mod Lite** (0% GPU) + HTML static SEO / OpenGraph / Schema.org pentru cititoare fără JS.
- **Bilingv instant (`RO` / `EN`)**, **Sunet procedural Web Audio** (fără fișiere externe) și descărcare directă **CV PDF** (`public/CV_Stefan_Petru_Stoiciu.pdf`).

## Pornire locală

```bash
npm install
npm run dev
```

## Build de producție & Deploy (Vercel / Netlify / Render)

```bash
npm run build
npm run preview
```

Directorul generat este `dist/` (aplicație statică SPA — deploy gratuit în 30 de secunde pe **Vercel**, **Netlify** sau **Cloudflare Pages**).
