# 3D Portfolio — Three.js

A single-page 3D portfolio: fixed WebGL scene (orbiting wireframe sphere + particles) behind scrollable content sections (Hero, About, Work, Skills, Contact). Built with Vite + Three.js, no framework, no backend.

## 1. Run locally in VS Code

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Edit any file in `src/` — it hot-reloads instantly.

## 2. Project structure

```
index.html          all page content/sections (edit your copy here)
src/style.css        all styling/theme (colors, fonts, layout)
src/main.js          entry point, wires scene + UI together
src/js/scene.js       Three.js scene: the orb, particles, scroll/mouse interaction
src/js/ui.js          loader, mobile nav, scroll-reveal animations
public/               static assets (favicon, resume, og-image) — copied as-is to build
vite.config.js        build config (base: './' so it works on any host/subpath)
vercel.json           tells Vercel how to build this
```

## 3. Customize content

- **Text/projects/links:** edit `index.html` directly — look for `#hero`, `#about`, `#work`, `#skills`, `#contact` sections.
- **Colors/fonts:** edit the `:root` variables at the top of `src/style.css`.
- **The 3D scene:** edit `src/js/scene.js`. Key things to tweak:
  - `IcosahedronGeometry` radius/detail → size/complexity of the orb
  - `starCount` / `dustCount` → particle density
  - `coreMat` / `innerMat` colors → match your palette
  - The `animate()` function controls scroll-linked motion

## 4. Build for production

```bash
npm run build      # outputs static site to /dist
npm run preview    # preview the production build locally
```

## 5. Deploy to Vercel

**Option A — CLI:**
```bash
npm i -g vercel
vercel
```
Follow the prompts (it auto-detects Vite via `vercel.json`).

**Option B — Dashboard:**
1. Push this repo to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: Vite (auto-detected). Click Deploy.

Also works as-is on Netlify (`npm run build`, publish dir `dist`) or GitHub Pages (set `base` in `vite.config.js` to `/your-repo-name/`).

## 6. Push to GitHub

```bash
git add .
git commit -m "Initial commit: 3D portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Tech stack

- [Three.js](https://threejs.org/) — WebGL scene
- [Vite](https://vitejs.dev/) — dev server & bundler
- Vanilla JS/CSS — no framework overhead
- [GSAP](https://gsap.com/) included as a dependency if you want to add extra scroll animations later
