# Adarsh H Pillai — Portfolio

Single-page Next.js portfolio. **Engineered Glass** aesthetic — Apple-style liquid glass UI on a calm, warm dark background.

Tech: Next.js 14 (App Router) · TypeScript · Tailwind CSS · framer-motion · lucide-react.

---

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
# production build (verifies zero TypeScript errors)
npm run build
npm run start
```

---

## Project images

The five PNGs you provided in the repo root were converted to optimized JPGs (~85% quality) and dropped at:

```
/public/images/mira.jpg
/public/images/argo.jpg
/public/images/facial-recognition.jpg
/public/images/nfc-mouse.jpg
/public/images/lfr.jpg
```

If you ever want to swap them, drop new files at exactly those paths and `next/image` will pick them up.

The sixth project — **ArUco VR Experience** — has no image yet. The card stack and modal will render an intentional fallback for it: a deep-purple panel with a subtle grid and the mono initials `AV`. To replace, drop a JPG at:

```
/public/images/aruco-placeholder.jpg
```

---

## Linked repos

The card stack pulls these external links from `lib/projects.ts`. Heads-up on which ones may need to be created:

| Project                         | href                                                                  | status                                |
|---------------------------------|-----------------------------------------------------------------------|---------------------------------------|
| Project Mira                    | `https://github.com/Dreadnought-Robotics/mira`                        | Verify this org/repo actually exists. |
| Project Argo                    | `null`                                                                | **No public link** — flagged in modal. Create the repo and update `lib/projects.ts` if you'd like. |
| Facial Recognition Attendance   | Google Drive folder                                                   | Live.                                 |
| NFC Mouse                       | `https://github.com/i-sonu/nfc-mouse`                                 | Verify.                               |
| Line-Following Maze Solver      | `https://github.com/i-sonu/lfr-room-electricity-manager`              | Verify.                               |
| ArUco VR Experience             | `null`                                                                | **No public link.** Update later.     |

To update any link, edit the `href` and `ctaLabel` fields in `lib/projects.ts`.

---

## Architecture

```
app/
  layout.tsx              # Fonts (Geist, Geist Mono), metadata, viewport
  page.tsx                # Hero + Showcase + Footer assembly
  globals.css             # Engineered-glass utility classes (.glass-pane, .glass-strip, .glass-chip, .glass-button, .glass-circle, .glass-cta)

components/ui/
  card-stack.tsx          # 21st.dev CardStack — copied verbatim, do not modify
  project-card.tsx        # Custom renderCard for desktop fan: image + tag chip + status badge
  project-mobile-card.tsx # Mobile graceful fallback (vertical stack, no 3D fan)
  project-detail-modal.tsx# Heavy-glass landscape modal (image left, content right)
  project-fallback.tsx    # Hue-coded fallback tile when an image is missing
  showcase.tsx            # Wires the modal state, swaps fan ↔ vertical list at md breakpoint
  nav.tsx                 # Fixed glass top nav with social icons
  footer.tsx              # Slim glass footer
  background-orbs.tsx     # Two static deep-teal orbs (no animation per spec)

lib/
  projects.ts             # Project data + types + social links
  utils.ts                # cn() class concatenator
```

All glass styling lives in `app/globals.css` as `@layer components` classes. No backdrop-blur logic is duplicated across files.

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repo.
3. Framework: **Next.js** (auto-detected). No env vars required.
4. Click **Deploy**.

Vercel handles everything — image optimization, font subsetting, edge caching.

---

## What was implemented vs. the spec

- ✅ Engineered Glass system — multi-layered translucency, inner gradient highlights on top edges, soft shadows, asymmetric bevel borders. Heavy on the modal, lighter on nav/footer.
- ✅ Calm warm dark background (#0a0a0c → #14141a) with a single radial depth wash.
- ✅ Two static deep teal-blue orbs (no animation).
- ✅ Inter (headings + body) + JetBrains Mono (accent/coordinates) via `next/font/google`. Both are listed in the spec as acceptable choices; `Geist` was not exported by `next/font/google` in Next 14.2.16. Swap the imports in `app/layout.tsx` if you upgrade Next to a version that ships Geist.
- ✅ CardStack component pasted verbatim into `components/ui/card-stack.tsx`.
- ✅ `cardWidth=520`, `cardHeight=340`, `loop=true`, `showDots=true`, `autoAdvance=false`.
- ✅ Custom renderCard with glass tag chip (top-left) + glass status badge with pulsing dot (top-right) for `ongoing`/`in-progress`. Dark gradient + title + 1-line description preserved.
- ✅ Active card opens detail modal on tap; drag still swipes (movement-threshold detection).
- ✅ Detail modal: heavy glass, landscape, image-left/content-right, ESC + backdrop-click + close-button to dismiss, framer-motion enter from `scale: 0.95, opacity: 0, y: 18`.
- ✅ Mobile fallback: vertically stacked cards (no 3D fan).
- ✅ All animations respect `prefers-reduced-motion`.
- ✅ TypeScript strict mode. No `any` types in author code (the verbatim CardStack has one explicit `any` from the source — preserved per "do not modify" instruction).
- ✅ Footer: copyright, "Chennai · IN", three social icons. No "made with ❤️".

## Customizing

- **Glass intensity** — `app/globals.css`. Tune `backdrop-filter: blur(...) saturate(...)` and the `inset` `box-shadow` rgba values. The pane is heavier than the strip by design.
- **Orb colors** — `components/ui/background-orbs.tsx`. Currently deep teal-blue family. Swap the `radial-gradient` rgba values to recolor.
- **Project order** — reorder the `projects` array in `lib/projects.ts`. The first item is the initially active card.
- **Add a project** — append a new `ProjectItem` to the array. Required fields are typed; the `fallbackHue` controls the placeholder color if the image isn't present yet.
