# Portfolio Expansion (11 Projects + Video Support) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 11 new projects with real screenshots and four short demo videos to the top of the portfolio grid, translated into English, Arabic, and Indonesian.

**Architecture:** Store curated static media per project under `public/portfolio/<slug>/` and reference those local paths from 11 new `PortfolioItem` entries prepended to `src/lib/data/portfolio.ts`. Extend `PortfolioItem` with an optional `videoUrl` so the existing project modal renders a native `<video>` player when present, falling back to the existing thumbnail `<img>` otherwise. Capture media from live URLs, prebuilt static bundles, and temporary client-side dummy data (reverted afterward).

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, next-intl v4, `react-photo-view`, Playwright (for screenshots + video capture).

**Spec:** `docs/superpowers/specs/2026-12-13-portfolio-projects-design.md`

## Global Constraints

- **No em dashes (`—`) anywhere in user-facing copy.** Arabic copy uses the Arabic comma (`،`).
- **No new runtime dependencies** in `obaid-qatan`. Capture scripts live in a scratch folder outside the repo (e.g. `D:/PROGRAMMING/.tmp-portfolio-capture/`) and are not committed.
- **No test framework exists in this repo.** Do not add one. Verification uses `yarn lint`, `yarn build`, and Playwright browser checks.
- **No git commits** unless the user explicitly asks. Leave the pre-existing modification to `src/lib/data/services/sharedCtaCopy.ts` untouched.
- **External repos stay clean:** any temporary mock/dummy-data edits made for screenshots or recordings in `meja-os`, `kodeksia`, `indhaj`, or `glarewave` must be reverted and verified via `git status` (or directory diff for non-git `meja-os`) before finishing.
- **Portfolio conventions:** `portfolio.ts` holds English strings used as `next-intl` lookup keys; `t(project.title)` and `t(project.description)` resolve via `src/messages/{en,ar,id}/portfolio.json`. Omit `liveUrl` / `sourceCodeUrl` when no public URL exists (buttons auto-hide).
- **Media naming:** `public/portfolio/<slug>/cover.png` (or `.jpg`) plus `shot-1.png`… and `demo.mp4` where applicable. Slugs: `meja-os`, `propterra`, `glarewave`, `liquid-glass-library`, `indhaj`, `verde-cafe`, `kodeksia`, `civil-lab`, `moshaar`, `abdan-mediator`, `abdan-lab-system`.

## Review Focus

- **Missing translation key:** if a title/description key is absent from any locale JSON, `next-intl` throws at render time. Task 4 verifies every key exists in `en`, `ar`, and `id` JSON and passes `yarn build`.
- **Unconverted `.webm` or oversized video:** Safari and some browsers reject raw `.webm` or large files. Task 2 & 3 convert all recordings to H.264 `.mp4` (`ffmpeg -c:v libx264 -pix_fmt yuv420p -movflags +faststart`) and verify each `demo.mp4` is under ~6 MB and plays in Chromium.
- **Broken image paths / 404s in modal gallery:** a mistyped filename in `public/portfolio/<slug>/` silently shows a broken `<img>`. Task 5 checks HTTP 200 for every `thumbnailUrl` and `imagesUrls` entry of the 11 new projects.
- **Temporary dummy data leaking into external repos:** Task 3 ends with a clean-tree check on every external project touched.
- **Private/sensitive data in screenshots:** captures from local mock UIs and live marketing pages must contain only synthetic demo records (no real patient, guest, or client PII).

---

### Task 1: Add optional video support to the portfolio modal

**Files:**
- Modify: `src/types/index.ts:3-17`
- Modify: `src/components/sections/Projects.tsx:103-111`

**Interfaces:**
- Consumes: existing `PortfolioItem` and `Projects` component.
- Produces: `PortfolioItem.videoUrl?: string`. When set, the modal's main media block renders `<video src={selectedProject.videoUrl} poster={selectedProject.thumbnailUrl} controls muted loop playsInline>` inside the same `relative aspect-video rounded-xl overflow-hidden border shadow-lg` wrapper; otherwise it renders the existing `<img>` unchanged.

- [ ] **Step 1: Extend the `PortfolioItem` type**

Add `videoUrl?: string;` after `imagesUrls: string[];` in `src/types/index.ts`.

- [ ] **Step 2: Render video in `Projects.tsx` when `videoUrl` is present**

In the modal's main media block, branch on `selectedProject.videoUrl`:
- If truthy: render `<video controls muted loop playsInline poster={selectedProject.thumbnailUrl} className="object-cover absolute inset-0 w-full h-full">` with `<source src={selectedProject.videoUrl} type="video/mp4" />`.
- Otherwise: keep the existing `<img>` block verbatim.

- [ ] **Step 3: Verify typecheck and lint**

Run: `yarn lint`
Expected: exit code 0, no new warnings or errors.

---

### Task 2: Capture media for live and zero-backend projects

**Files:**
- Create: `public/portfolio/propterra/*` (cover + 4 shots)
- Create: `public/portfolio/liquid-glass-library/*` (cover + 4 shots)
- Create: `public/portfolio/moshaar/*` (cover + 3 shots)
- Create: `public/portfolio/verde-cafe/*` (cover + 4 shots)
- Create: `public/portfolio/civil-lab/*` (cover + 4 shots + `demo.mp4`)
- Create: `public/portfolio/abdan-mediator/*` (cover + 3 shots)
- Create: `public/portfolio/abdan-lab-system/*` (cover + 4 shots)

**Interfaces:**
- Consumes: Playwright from `D:/PROGRAMMING/000 ObekasApps 000/petnic/node_modules/playwright` (or `pnpm dlx playwright`), cached Chromium / local Chrome, and bundled `ffmpeg-win64.exe` under `%LOCALAPPDATA%/ms-playwright/ffmpeg-1013/`.
- Produces: `cover.*` (1440×900 or 16:10 crop), 3–4 `shot-N.png` gallery images, and `civil-lab/demo.mp4` (~20s H.264 walkthrough of structural workbench → space planner).

- [ ] **Step 1: Set up scratch capture workspace and static server**

Create `D:/PROGRAMMING/.tmp-portfolio-capture/` with a minimal Node static-file server (SPA fallback to `index.html`) to serve local `dist/` / `out/` builds on free ports (e.g. 4310–4319). Capture raw files into scratch subfolders per slug; copy only curated assets to `public/portfolio/<slug>/`.

- [ ] **Step 2: Capture public marketing / demo sites**

At 1440×900, capture hero + scrolled feature sections for:
- `propterra`: `https://propterra.saas-tech.net/` (hero dashboard preview, channel-sync timeline, AI assistant, analytics/pricing). Also check `apps/web-dashboard/dist` served locally if dashboard captures add value.
- `liquid-glass-library`: `https://lgcl.netlify.app/` (glass controls playground, iOS 26 fluid card, dark-mode component sections).
- `moshaar`: `https://moshaar.com/en` and `https://moshaar.com/` (hero workspace mockup, chat-to-task flow, AI agents).
- `abdan-mediator`: `https://abdan.co/mediator` plus copy `petnic/src/assets/imgs/landing/mediator/mediator-1.png`…`mediator-3.png`.
- `abdan-lab-system`: `https://abdan.co/lab-system` plus copy `petnic/src/assets/imgs/landing/mediator/lab-dashboard-1.png`…`lab-dashboard-4.png`.

- [ ] **Step 3: Serve Verde Café static export and capture**

Serve `D:/PROGRAMMING/000 ObekasApps 000/landing-pages/development/verde-cafe/out` locally; capture home hero, menu with cart drawer open, Space gallery, and reservation form.

- [ ] **Step 4: Capture CivilLab screenshots and record demo video**

Serve `D:/PROGRAMMING/000 ObekasApps 000/eng-projects/development/apps/civil-web/dist`. Create a sample project in the UI (persists in IndexedDB), capture dashboard + structural diagrams + floor plan, and record a ~20s 1280×800 video (`recordVideo` in Playwright context) walking through running a beam analysis and viewing shear/bending diagrams. Convert `.webm` → `demo.mp4` with bundled `ffmpeg` (`-c:v libx264 -pix_fmt yuv420p -crf 26 -movflags +faststart`).

- [ ] **Step 5: Verify image and video files exist and are non-trivial in size**

Check every file under `public/portfolio/{propterra,liquid-glass-library,moshaar,verde-cafe,civil-lab,abdan-mediator,abdan-lab-system}/` is > 20 KB (and `demo.mp4` < 6 MB).

---

### Task 3: Capture Meja OS, Glarewave, Indhaj, and Kodeksia using temporary mock data, then revert

**Files:**
- Create: `public/portfolio/meja-os/*` (cover + 3 shots + `demo.mp4`)
- Create: `public/portfolio/glarewave/*` (cover + 3 shots + `demo.mp4`)
- Create: `public/portfolio/indhaj/*` (cover + 3 shots)
- Create: `public/portfolio/kodeksia/*` (cover + 3 shots + `demo.mp4`)

**Interfaces:**
- Consumes: scratch static server from Task 2, local `pnpm`/`npm`/`yarn` dev servers, and Playwright video recording from Task 2.
- Produces: curated screenshots + 20–25s `demo.mp4` for `meja-os`, `glarewave`, and `kodeksia`; screenshots for `indhaj`; zero leftover modifications in external project folders.

- [ ] **Step 1: Record baseline state of external projects**

Run `git status --porcelain` in `propterra`, `glarewave`, `build-liquid-glass-component-library`, `indhaj-frontend`, `kodeksia`, `eng-projects/development`, `petnic-lab-mediator`, and `petnic`; for non-git `meja-os`, back up any file before editing. Record pre-existing dirty files so only our own edits are reverted.

- [ ] **Step 2: Meja OS — temporary client-side bootstrap mock, capture, video, revert**

In `D:/PROGRAMMING/000 ObekasApps 000/meja-os/development`, temporarily stub the `trpc.meja.bootstrap.useQuery` data in `src/components/meja/MejaProvider.tsx` (using the shape from `db:seed`) with realistic café tables, orders, and QRIS payments. Run `npm run dev` (or `vite`) on a free port, capture owner dashboard, kitchen queue, and customer QR menu, and record a ~25s walkthrough across table → kitchen → payment views. Revert the temporary edit afterward.

- [ ] **Step 3: Glarewave — local viewer + synthetic DICOM, capture, video, revert**

Serve `D:/PROGRAMMING/000 ObekasApps 000/glarewave/dist` locally. If a synthetic DICOM file or sample fixture exists (or generate a minimal valid secondary-capture DICOM via a scratch script), load it into the client-side viewer; otherwise capture the upload/viewer workspace UI. Capture viewer + measurement tools and record a ~20s walkthrough. Revert any temporary edits.

- [ ] **Step 4: Indhaj — local UI with temporary mock data, capture, revert**

Serve `D:/PROGRAMMING/000 Hal Wa Rabt 000/Indhaj/indhaj-frontend/dist` or run `yarn dev`. If auth/API blocks the dashboard, temporarily seed local mock user/projects in the auth/dashboard store, capture home, project wizard, and dashboard, then revert.

- [ ] **Step 5: Kodeksia — wire existing `mock-data.ts` temporarily, capture, video, revert**

In `D:/PROGRAMMING/000 ObekasApps 000/kodeksia/development/apps/web`, temporarily point the claims list/review pages to the existing `src/lib/mock-data.ts` (`mockClaims`) instead of `localhost:3001` and bypass the login redirect. Serve on a free port, capture the claims dashboard and AI processing/review sheet, record a ~25s walkthrough, then revert all edits.

- [ ] **Step 6: Verify all external repos are clean of temporary edits**

Run `git status --porcelain` on all touched external repos and confirm no new modifications or untracked files remain compared to Step 1.

---

### Task 4: Add the 11 portfolio entries and tri-lingual translations

**Files:**
- Modify: `src/lib/data/portfolio.ts`
- Modify: `src/messages/en/portfolio.json`
- Modify: `src/messages/ar/portfolio.json`
- Modify: `src/messages/id/portfolio.json`

**Interfaces:**
- Consumes: `PortfolioItem` (with `videoUrl?`) from Task 1 and media paths from Tasks 2–3.
- Produces: 11 new objects prepended to `export const portfolio: PortfolioItem[]`, each with `id` = slug, `createdAt` ISO string, `thumbnailUrl: "/portfolio/<slug>/cover.png"` (matching actual extension), `imagesUrls`, `role`, `tags`, and optional `videoUrl: "/portfolio/<slug>/demo.mp4"`, `liveUrl`, `sourceCodeUrl`.

- [ ] **Step 1: Prepend the 11 entries to `src/lib/data/portfolio.ts`**

Use exact dates/roles/URLs from the spec table (using the capture month for `createdAt` where no public release date is documented). Roles: Fullstack Developer (Meja OS, PropTerra, Kodeksia, Moshaar, Abdan Mediator, Abdan Lab System); Frontend Developer (Glarewave, Indhaj, Verde Café, CivilLab); Creator & Maintainer (Liquid Glass). Include `sourceCodeUrl: "https://github.com/ObaidQatan/liquid-glass-component-library"` for Liquid Glass. Set `videoUrl` only on `meja-os`, `glarewave`, `kodeksia`, and `civil-lab`.

- [ ] **Step 2: Add English keys to `src/messages/en/portfolio.json`**

For each project, add its exact title and description as keys mapping to polished English copy (matching existing convention). Ensure no em dashes (`—`) appear.

- [ ] **Step 3: Add Arabic keys to `src/messages/ar/portfolio.json`**

Translate all 11 titles and descriptions into clear Saudi-lean business Arabic, using Arabic commas (`،`) and keeping product/tech names recognizable (e.g., PropTerra, Moshaar, DICOM, QRIS). No em dashes.

- [ ] **Step 4: Add Indonesian keys to `src/messages/id/portfolio.json`**

Translate all 11 titles and descriptions into natural Bahasa Indonesia. No em dashes.

- [ ] **Step 5: Validate JSON and key parity across all three locales**

Run a Node script checking that all 22 new keys (11 titles + 11 descriptions) exist in `en`, `ar`, and `id`, and that no string contains `—`.
Expected: `22 keys present in en/ar/id; no em dashes`.

---

### Task 5: End-to-end verification

**Files:**
- Verify: `src/lib/data/portfolio.ts`, `src/components/sections/Projects.tsx`, `public/portfolio/*`

**Interfaces:**
- Consumes: all previous tasks.
- Produces: verified production build with passing lint and browser checks.

- [ ] **Step 1: Run lint and production build**

Run: `yarn lint && yarn build`
Expected: both exit 0 with no TypeScript or ESLint errors.

- [ ] **Step 2: Verify in browser via Playwright**

Start `yarn start` (or `yarn dev`) and run a scratch Playwright check on `http://localhost:3000/en`, `/ar`, and `/id`:
- Grid renders 26 cards; the first card is MEJA OS.
- Every `thumbnailUrl` and gallery image URL for the 11 new projects returns HTTP 200.
- Opening the MEJA OS modal plays `/portfolio/meja-os/demo.mp4` (`video.readyState >= 2` and `!video.paused` after `play()`).
- Liquid Glass modal shows the Source Code button; projects without URLs hide the Live Demo button.
- Arabic page renders RTL without overflow; Indonesian strings render correctly.

- [ ] **Step 3: Final cleanliness check**

Confirm external project repos have no leftover temporary edits, and `git status` in `obaid-qatan` shows only the intended portfolio files plus the user's pre-existing `sharedCtaCopy.ts` modification.
