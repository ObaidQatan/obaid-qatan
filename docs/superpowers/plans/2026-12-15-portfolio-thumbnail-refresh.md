# Portfolio Thumbnail Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Regenerate the approved portfolio project covers as exact 16:9 floating UI thumbnails while preserving the current portfolio data model.

**Architecture:** Add a small Node/`sharp` batch generator driven by an explicit JSON manifest. The generator normalizes every source into a 1600×900 output with a blurred backdrop, rounded foreground card, and soft shadow; live captures are saved only as temporary source files for composition.

**Tech Stack:** Node.js, `sharp` (already resolvable in this workspace), existing `public/portfolio` assets, Kimi WebBridge only if live capture is needed.

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-thumbnail-refresh-design.md`

## Global Constraints

- Canvas aspect ratio: exactly 16:9; use 1600×900 output.
- Outer padding: 7%–10%; use 8% (`128px` left/right, `72px` top/bottom).
- Backdrop blur radius: 80px–120px; use `100px`.
- Card corner radius: 24px–36px; use `30px`.
- Shadow vertical offset: 16px–28px; use `22px`.
- Shadow blur radius: 56px–80px; use `68px`.
- Shadow opacity: 10%–16%; use `14%`.
- Never stretch or squash a source screenshot. If the source is not wide enough for the padded card, fill the card with a blurred cover of the same source and composite the sharp source with `fit: contain` centered inside the card.
- Keep `src/lib/data/portfolio.ts` unchanged unless an output path must be added; all approved outputs overwrite existing `cover.webp` files.
- Do not run git-mutating commands unless the owner separately asks for a commit.

## Review Focus

- Non-16:9 owner-provided sources (Moshaar/Moshaar App) must not be distorted; the blurred-fill card method is expected.
- Dark sources (Liquid Glass/Moshaar App) must remain crisp against a pale, heavily blurred backdrop without heavy corner patches.
- Propterra booking must show more listing cards, no hovered listing card, and clearly visible map price pills.
- Abdan Labs must show `/lab/exams/[id]` with Payment Gateway selected, visible Pay Via Platform buttons, and exactly 3 samples.
- Existing locale variants must remain paired: EN/AR where `thumbnailsByLocale` exists, single cover otherwise.

---

## File Structure

- Create: `scripts/make-precise-thumbs.mjs`
  - Responsibility: read manifest jobs, generate one 1600×900 WebP thumbnail per job, print written paths.
- Create: `scripts/precise-thumbnail-manifest.json`
  - Responsibility: explicit mapping from each source screenshot to each existing cover output.
- Create during live-capture tasks: `scripts/tmp-thumbnail-sources/`
  - Responsibility: temporary captured source screenshots for Propterra booking and Abdan Labs; not referenced by `portfolio.ts`.
- Modify: `public/portfolio/**/cover.webp`
  - Responsibility: final overwritten thumbnail assets only.
- Modify only if needed: `src/lib/data/portfolio.ts`
  - Responsibility: path references; expected to remain unchanged for this refresh.

## Source-to-output manifest

Use these existing raw gallery sources for “same shot” jobs:

| Project | EN source | AR source | Outputs |
|---|---|---|---|
| MejaOS | `public/portfolio/meja-os/en/tables.png` | `public/portfolio/meja-os/ar/tables.png` | `public/portfolio/meja-os/{en,ar}/cover.webp` |
| Propterra | `public/portfolio/propterra/en/calendar.png` | `public/portfolio/propterra/ar/calendar.png` | `public/portfolio/propterra/{en,ar}/cover.webp` |
| Propterra booking | `scripts/tmp-thumbnail-sources/propterra-booking-search-map.png` | same EN capture for AR | `public/portfolio/propterra-booking/{en,ar}/cover.webp` |
| Propterra App | `C:/Users/ogate/Downloads/propterra shots/app/propterra app thumbnail generated [EN].jpeg` | `C:/Users/ogate/Downloads/propterra shots/app/propterra app thumbnail generated.jpeg` | `public/portfolio/propterra-mobile/{en,ar}/cover.webp` |
| CivilLab | `C:/Users/ogate/Downloads/Screenshot 2026-12-15 013136.png` | same source | `public/portfolio/civil-lab/en/cover.webp` |
| Kodeksia | `public/portfolio/kodeksia/en/analyze-results.png` | same EN source | `public/portfolio/kodeksia/en/cover.webp` |
| Liquid Glass | `public/portfolio/liquid-glass-library/cover.png` | same source | `public/portfolio/liquid-glass-library/cover.webp` |
| Verde Cafe | `public/portfolio/verde-cafe/en/hero.png` | same EN source | `public/portfolio/verde-cafe/en/cover.webp` |
| Abdan Labs | `scripts/tmp-thumbnail-sources/abdan-lab-exams-payment.png` | same EN capture for AR | `public/portfolio/abdan-lab-system/{en,ar}/cover.webp` |
| Abdan Lab Mediator | `public/portfolio/abdan-mediator/en/overview.png` | same EN source | `public/portfolio/abdan-mediator/en/cover.webp` |
| Indhaj | `public/portfolio/indhaj/ar/dashboard.png` | same AR source | `public/portfolio/indhaj/ar/cover.webp` |
| Moshaar | `C:/Users/ogate/Downloads/moshar shots/moshaar thumbnail [EN].jpeg` | `C:/Users/ogate/Downloads/moshar shots/moshaar thumbnail.png` | `public/portfolio/moshaar/{en,ar}/cover.webp` |
| Moshaar App | `C:/Users/ogate/Downloads/moshar shots/app/moshaar app thumbnail [EN].jpeg` | `C:/Users/ogate/Downloads/moshar shots/app/moshaar app thumbnail.jpeg` | `public/portfolio/moshaar-app/en/cover.webp` only |

### Task 1: Precise thumbnail generator

**Files:**
- Create: `scripts/make-precise-thumbs.mjs`
- Create: `scripts/precise-thumbnail-manifest.json`

**Interfaces:**
- Consumes: JSON manifest shaped as `{ "jobs": [{ "source": string, "output": string }] }`.
- Produces: `generateThumbnail(source: string, output: string): Promise<void>` and CLI behavior `node scripts/make-precise-thumbs.mjs [--only <outputSubstring> ...]`, where `--only` is repeatable and matches any job whose output contains the substring.

- [ ] **Step 1: Write the manifest with the source-to-output table above**

Use absolute repo-relative paths for repo assets and absolute Windows paths for owner-provided Downloads assets.

- [ ] **Step 2: Implement `generateThumbnail` in `scripts/make-precise-thumbs.mjs`**

Use `sharp` and the exact global values: 1600×900, 8% padding, 100px backdrop blur, 30px card radius, 22px shadow offset, 68px shadow blur, 14% shadow opacity. Implement the blurred same-source card fill for non-16:9 sources; never distort the sharp screenshot.

- [ ] **Step 3: Check script syntax**

Run: `node --check scripts/make-precise-thumbs.mjs`
Expected: exits 0 with no syntax error.

- [ ] **Step 4: Generate one known cover as a smoke test**

Run: `node scripts/make-precise-thumbs.mjs --only public/portfolio/meja-os/en/cover.webp`
Expected: script prints the written MejaOS EN cover path.

- [ ] **Step 5: Verify smoke-test metadata**

Run: `node -e "import('sharp').then(async s=>{const m=await s.default('public/portfolio/meja-os/en/cover.webp').metadata(); console.log(m.width+'x'+m.height+' '+m.format); if(m.width!==1600||m.height!==900||m.format!=='webp') process.exit(1)})"`
Expected: prints `1600x900 webp` and exits 0.

### Task 2: Static same-shot covers

**Files:**
- Modify: `public/portfolio/meja-os/en/cover.webp`
- Modify: `public/portfolio/meja-os/ar/cover.webp`
- Modify: `public/portfolio/propterra/en/cover.webp`
- Modify: `public/portfolio/propterra/ar/cover.webp`
- Modify: `public/portfolio/kodeksia/en/cover.webp`
- Modify: `public/portfolio/liquid-glass-library/cover.webp`
- Modify: `public/portfolio/verde-cafe/en/cover.webp`
- Modify: `public/portfolio/abdan-mediator/en/cover.webp`
- Modify: `public/portfolio/indhaj/ar/cover.webp`

**Interfaces:**
- Consumes: Task 1 generator and manifest.
- Produces: Regenerated covers for all static same-shot jobs except special/provided/live-capture projects.

- [ ] **Step 1: Generate all static same-shot covers**

Run: `node scripts/make-precise-thumbs.mjs --only meja-os --only propterra/en --only propterra/ar --only kodeksia --only liquid-glass --only verde-cafe --only abdan-mediator --only indhaj`
Expected: one written-path line for each output listed in this task, with no unrelated manifest job matching the provided substrings.

- [ ] **Step 2: Read back representative outputs**

Read back with `ReadMediaFile`: MejaOS EN, Propterra EN, Kodeksia, Liquid Glass, Verde Cafe, Abdan Mediator, Indhaj.
Expected: each is 1600×900 or visibly 16:9, with crisp card UI, pale blurred backdrop, rounded card, and soft low shadow.

### Task 3: Provided-source covers

**Files:**
- Modify: `public/portfolio/propterra-mobile/en/cover.webp`
- Modify: `public/portfolio/propterra-mobile/ar/cover.webp`
- Modify: `public/portfolio/civil-lab/en/cover.webp`
- Modify: `public/portfolio/moshaar/en/cover.webp`
- Modify: `public/portfolio/moshaar/ar/cover.webp`
- Modify: `public/portfolio/moshaar-app/en/cover.webp`

**Interfaces:**
- Consumes: Task 1 generator; owner-provided image files under `C:/Users/ogate/Downloads`.
- Produces: Covers for projects whose new shots were supplied directly by the owner.

- [ ] **Step 1: Confirm all provided source files exist**

Check paths:
- `C:/Users/ogate/Downloads/propterra shots/app/propterra app thumbnail generated.jpeg`
- `C:/Users/ogate/Downloads/propterra shots/app/propterra app thumbnail generated [EN].jpeg`
- `C:/Users/ogate/Downloads/Screenshot 2026-12-15 013136.png`
- `C:/Users/ogate/Downloads/moshar shots/moshaar thumbnail.png`
- `C:/Users/ogate/Downloads/moshar shots/moshaar thumbnail [EN].jpeg`
- `C:/Users/ogate/Downloads/moshar shots/app/moshaar app thumbnail.jpeg`
- `C:/Users/ogate/Downloads/moshar shots/app/moshaar app thumbnail [EN].jpeg`

Expected: every path exists.

- [ ] **Step 2: Generate provided-source covers**

Run: `node scripts/make-precise-thumbs.mjs --only propterra-mobile --only civil-lab --only moshaar`
Expected: six cover files are written: Propterra App EN/AR, CivilLab EN, Moshaar EN/AR, Moshaar App EN.

- [ ] **Step 3: Read back provided-source outputs**

Read back Propterra App EN/AR, CivilLab, Moshaar EN/AR, and Moshaar App.
Expected: CivilLab uses the exact supplied 3D design; Moshaar EN/AR use the supplied language-specific shots; no source appears stretched.

### Task 4: Live-capture covers

**Files:**
- Create: `scripts/tmp-thumbnail-sources/propterra-booking-search-map.png`
- Create: `scripts/tmp-thumbnail-sources/abdan-lab-exams-payment.png`
- Modify: `public/portfolio/propterra-booking/en/cover.webp`
- Modify: `public/portfolio/propterra-booking/ar/cover.webp`
- Modify: `public/portfolio/abdan-lab-system/en/cover.webp`
- Modify: `public/portfolio/abdan-lab-system/ar/cover.webp`

**Interfaces:**
- Consumes: Kimi WebBridge/browser capture workflow; Task 1 generator.
- Produces: temporary source captures and regenerated covers for the two state-dependent jobs.

- [ ] **Step 1: Capture Propterra booking in the requested state**

Open `https://propterra.saas-tech.net/`, navigate to the booking/search-map view, remove/hide any Next.js logo from the captured framing, ensure more than two listing cards are visible, ensure no listing card is hovered/open, and capture the map with price pills visible. Save as `scripts/tmp-thumbnail-sources/propterra-booking-search-map.png`.

- [ ] **Step 2: Capture Abdan Labs in the requested state**

Open the Abdan Labs exam detail route `/lab/exams/[id]`, select Payment Gateway as the payment method so Pay Via Platform buttons are visible, ensure exactly 3 samples are shown, and save the capture as `scripts/tmp-thumbnail-sources/abdan-lab-exams-payment.png`.

- [ ] **Step 3: Generate live-capture covers**

Run: `node scripts/make-precise-thumbs.mjs --only propterra-booking --only abdan-lab-system`
Expected: four cover files are written for Propterra booking EN/AR and Abdan Labs EN/AR.

- [ ] **Step 4: Read back live-capture outputs**

Read back both Propterra booking covers and both Abdan Labs covers.
Expected: booking has multiple listing cards, no hovered card, and visible map price pills; Abdan Labs shows the exam detail page with Payment Gateway and 3 samples.

### Task 5: Validation

**Files:**
- Verify: `public/portfolio/**/cover.webp`
- Verify: `src/lib/data/portfolio.ts`

**Interfaces:**
- Consumes: all generated outputs.
- Produces: final verification evidence and a clear statement of whether code changed.

- [ ] **Step 1: Verify all output dimensions**

Run: `node -e "import('sharp').then(async s=>{const fs=await import('fs'); const paths=JSON.parse(fs.readFileSync('scripts/precise-thumbnail-manifest.json','utf8')).jobs.map(j=>j.output); for (const p of paths) { const m=await s.default(p).metadata(); console.log(p+' '+m.width+'x'+m.height+' '+m.format); if(m.width!==1600||m.height!==900||m.format!=='webp') process.exitCode=1; }})"`
Expected: every manifest output prints `1600x900 webp` and the command exits 0.

- [ ] **Step 2: Inspect final cover set**

Use `ReadMediaFile` on every final cover or a contact-sheet equivalent generated locally.
Expected: all 13 requested projects are represented; no output has harsh sticker shadows, strong backdrop patches, clipped shadows, or distorted screenshots.

- [ ] **Step 3: Check data references**

Run: `git diff -- src/lib/data/portfolio.ts`
Expected: no diff unless a path was intentionally added; if no diff, state that data paths were preserved.

- [ ] **Step 4: Run project validation if code changed**

If and only if `src/lib/data/portfolio.ts` changed, run `yarn lint` and `yarn build`.
Expected: both complete successfully. If only binary assets changed, report that lint/build were not necessary.
