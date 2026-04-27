# Liquid-Glass Portfolio Template

A single-page Next.js portfolio with an Apple-style **engineered glass** UI. Built for showcasing projects — not a resume clone. Calm warm dark backdrop, two static deep-teal orbs, image-forward 3D card stack, heavy-glass project detail modal, slim glass nav and footer.

If you want to use this as a starting point for your own portfolio, this guide walks you through it.

---

## Stack

- Next.js 14 (App Router) · TypeScript (strict)
- Tailwind CSS
- framer-motion (drag-to-swipe stack, modal transitions)
- lucide-react (icons)
- Inter + JetBrains Mono via `next/font/google`

---

## Get started

```bash
git clone <this-repo-url> my-portfolio
cd my-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

---

## Make it yours

You only need to touch four things.

### 1. Personal info, tagline, social links

**`lib/projects.ts`** — bottom of the file:

```ts
export const SOCIAL_LINKS = {
  github: "https://github.com/yourname",
  linkedin: "https://www.linkedin.com/in/yourname/",
  email: "mailto:you@example.com",
};
```

**`app/page.tsx`** — the hero section. Replace:

- The coordinate locator (latitude/longitude + city)
- `ADARSH H PILLAI` → your name
- The tagline line ("Building autonomous systems · …")
- The 4-cell spec grid (FIELD / YEAR / FOCUS / STATUS)

**`app/layout.tsx`** — page metadata (browser tab title, description, OpenGraph tags).

### 2. Projects

**`lib/projects.ts`** — replace the `projects` array. Each entry follows this shape:

```ts
{
  id: 1,
  title: "Your Project",
  tag: "Category · Subcategory",
  shortDescription: "One line shown on the card.",
  fullDescription: "Full paragraph shown inside the detail modal.",
  techStack: ["Tech 1", "Tech 2", "Tech 3"],
  imageSrc: "/images/your-project.jpg",   // or "" to render the fallback tile
  href: "https://github.com/...",          // or null for no link
  ctaLabel: "View on GitHub",              // or null
  status: "ongoing",                       // "ongoing" | "in-progress" | "completed"
  fallbackHue: "deep-blue",                // "deep-blue" | "deep-purple" | "warm-amber" | "steel"
  initials: "PR",                          // 2 letters shown on the fallback tile
}
```

The first project in the array is the one that loads active in the card stack. Order matters — put your strongest project first.

`status: "ongoing"` shows a green pulsing **ONGOING** badge, `"in-progress"` shows an amber **IN PROGRESS** badge, `"completed"` shows nothing.

### 3. Project images

Drop your images in `public/images/` matching the `imageSrc` paths from step 2.

- Format: JPG (PNG works but is heavier)
- Aspect ratio: roughly 16:10 looks best in the card and modal
- File size: aim for under 1 MB each — `next/image` will optimize on top of that

If a project has no image yet, set `imageSrc: ""` and a hue-coded fallback tile with the project's initials renders instead. Looks intentional, not broken.

### 4. (Optional) Tweak the look

- **Glass intensity** — `app/globals.css`. `.glass-pane` is heaviest (modal); `.glass-strip` is lighter (nav, footer). Tune `backdrop-filter: blur(...) saturate(...)` and the inset `box-shadow` rgba values.
- **Background orb colors** — `components/ui/background-orbs.tsx`. Edit the `radial-gradient` rgba values to recolor. Two orbs is enough — don't add more.
- **Fonts** — `app/layout.tsx`. Swap Inter / JetBrains Mono for any other `next/font/google` pair (Geist, Space Grotesk, etc.).
- **Card stack geometry** — props on `<CardStack>` in `components/ui/showcase.tsx`: `cardWidth`, `cardHeight`, `spreadDeg`, `overlap`.

---

## Project structure

```
app/
  layout.tsx               metadata, fonts
  page.tsx                 hero + showcase assembly
  globals.css              glass utility classes
components/ui/
  card-stack.tsx           3D fanned card stack (do not modify)
  project-card.tsx         custom renderCard: tag chip + status badge
  project-mobile-card.tsx  mobile fallback (vertical stack, no fan)
  project-detail-modal.tsx heavy-glass landscape modal
  project-fallback.tsx     hue-coded tile when an image is missing
  showcase.tsx             wires the modal state, swaps fan ↔ vertical at md breakpoint
  nav.tsx · footer.tsx · background-orbs.tsx
lib/
  projects.ts              project data, types, social links
  utils.ts                 cn() class concatenator
```

All glass styling lives in `app/globals.css` as `@layer components` classes — no `backdrop-blur` logic is duplicated across files.

---

## Deploy

### Netlify (recommended for free hobby use)

1. Push your fork to GitHub.
2. Netlify → **Add new site → Import an existing project → GitHub** → pick the repo.
3. Build command and publish directory auto-detect for Next.js (`npm run build` / `.next`).
4. Click **Deploy**. First build takes ~2 min; every push to `main` auto-redeploys after that.

### Vercel

1. Push your fork to GitHub.
2. Vercel → **Add New → Project** → pick the repo.
3. No env vars, no config. Click **Deploy**.

---

## Build verification

```bash
npm run build      # production build — should finish with zero TypeScript errors
npm run start      # serve the production bundle locally
```

If the build fails on a fresh clone, the most common cause is `next/font/google` not reaching Google Fonts during the build. Check your network and rerun.
