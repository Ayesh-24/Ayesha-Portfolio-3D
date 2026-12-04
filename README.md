# Ayesha Madni — Immersive 3D Portfolio

An award-style, scroll-driven 3D portfolio. The whole site is one continuous
cinematic Three.js scene: the camera flies through a rotating project ring,
dives through a portal, explodes a services object into five skill layers,
arrives inside a 360° gallery room, and lands on an about/proof/contact finale.

**Stack:** React + Vite + TypeScript · Three.js + React Three Fiber + Drei ·
GSAP ScrollTrigger · Lenis smooth scroll · Tailwind CSS · Framer Motion.

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # type-checks, then builds to dist/
npm run preview    # preview the production build locally
```

## Deploy to Vercel

1. Push this folder to a GitHub repo (or import the folder directly in Vercel).
2. In Vercel: **New Project → Import** the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`,
   output directory `dist`. No environment variables needed.
4. Deploy. Every later push redeploys automatically.

> This local build has **not** been pushed or deployed yet — it is ready for
> review first.

---

## Editing content — `src/content.ts`

Everything (projects, services, stats, certificates, testimonials, links,
EN/UR strings) is data-driven from **`src/content.ts`**. Edit that one file;
no component changes needed.

### Swap project images

Images live in `public/`:

| Folder | Contents |
|---|---|
| `public/projects/01.jpg … 12.jpg` | Gallery project covers (numbered, referenced from `content.ts`) |
| `public/designs/` | 26 graphic-design pieces (used on the hero ring) |
| `public/videos/` | AI video thumbnails |
| `public/certs/cert-1.jpg … cert-7.jpg` | Certificate images |
| `public/avatar.png` | Ayesha's photo cutout (gallery avatar) |
| `public/about-illustration.png` | About-section illustration |
| `public/og.png` | Social-share (Open Graph) image |
| `public/cv.pdf` | Downloadable CV |

To replace a project cover, overwrite the numbered file in `public/projects/`
and update its entry in `content.ts` if the title/link changes. To add a
project, add an entry to the `projects` array (and a new image file).

### Avatar: photo billboard → 3D model (GLB)

The gallery avatar currently uses the photo cutout `public/avatar.png` on a
camera-facing billboard. To use a real 3D model instead, drop a GLB file at
**`public/avatar.glb`** — the site detects it at runtime and swaps it in
automatically (with the billboard as a safe fallback if the file is missing
or invalid).

### Testimonials

The three testimonial cards in `content.ts` are clearly marked
`[Placeholder]` — replace the quotes, names and roles with real client words.

### CV

`public/cv.pdf` is generated from her real data by `scripts/make-cv.mjs`:

```bash
npm run cv
```

Edit that script to change CV content, then re-run.

---

## How it works

- **One fixed `<Canvas>`** behind a tall HTML scroll container. GSAP
  ScrollTrigger scrubs a single `progress` value (0→1) that drives the camera
  path, background colour journey (slate `#2b3040` → electric blue `#0a2cff`
  → deep blue `#061a6b`), and each scene's animation. Lenis provides smooth
  scrolling; the mouse adds parallax.
- **Scenes:** `ProjectRing` (3 rotating rings of curved tiles) →
  portal dive (camera + FOV) → `ServicesExplode` (5 glass layers + gold
  leader lines) → `GalleryWall` (cylinder of project cards, reflective floor,
  rock island + avatar, category filters, click-to-open modal) → finale
  backdrop (gold ring + orb) with an HTML about/proof/contact overlay revealed
  by a circular clip-path.
- **HUD:** logo/monogram, nav, EN/UR toggle (Urdu strings + RTL on overlays),
  gold "Let's talk" pill, sound toggle (visual only — no audio asset yet),
  scroll-progress bar, `01 / 05` section counter, custom magnetic cursor.
- **Fallback:** screens under 768px, `prefers-reduced-motion`, or no WebGL get
  a lightweight stacked HTML version with the same content
  (`MobileFallback.tsx`).
- **Performance:** adaptive DPR via `PerformanceMonitor`, fog + particles for
  depth, textures loaded once and reused. The JS bundle is ~1.6 MB
  (~460 KB gzipped) — normal for a Three.js site.

### Notes / honest simplifications

- Bloom postprocessing was skipped to keep the build robust; glow is faked
  with emissive materials, sparkles and tone-mapped-off textures.
- The portal "radial blur" is approximated with a fast dolly + FOV widening.
- Sound toggle is visual-only (no audio files bundled).
- BuildSync AI / Nexora AI tools currently run on their demo engines until
  their live Gemini keys are added — the copy avoids claiming live AI.

## Screenshots

`shots/` contains desktop captures of all five scenes plus the mobile
fallback (regenerate with `npm run preview` + `npm run shots`).
