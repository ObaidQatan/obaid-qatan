# Design: Portfolio Expansion (11 New Projects + Video Support)

Date: 2026-12-13 · Repo: `obaid-qatan`

## Intent & why

Add 11 recent projects to the landing-page portfolio section so it reflects current full-stack, AI, desktop, and engineering work, with real UI screenshots and short demo videos for four key apps.

## Confirmed decisions (2026-12-13)

- **Order:** Prepend the 11 new projects at the top of the portfolio grid; keep all 15 existing projects below unchanged.
- **Video:** Record short looping walkthrough videos for Meja OS, Glarewave, Kodeksia, and CivilLab, and extend the project modal to play them.

## Approaches considered

1. **Local media in `public/portfolio/<slug>/` + optional `videoUrl` on `PortfolioItem` (CHOSEN)**
   - Each project gets a folder under `public/portfolio/` holding its cover image, gallery screenshots, and (where applicable) `demo.mp4`.
   - Add optional `videoUrl?: string` to `PortfolioItem`. In `Projects.tsx`, when a project has a `videoUrl`, the modal's main media block renders a native `<video controls muted loop playsInline poster={thumbnailUrl}>` player; otherwise it renders the existing thumbnail `<img>` unchanged. Gallery remains `react-photo-view` images.
   - Trade-off: adds ~5–20 MB of static media to `public/`, but keeps the site self-contained with no external image-host dependency.
2. **Screenshots only (rejected by owner)** — would skip video support and leave out requested demo recordings.
3. **External image hosting (rejected)** — would re-introduce third-party URL fragility and require `next.config.mjs` `remotePatterns` changes.

## The 11 projects (top to bottom)

| Slug | Project | Role | Live / Source URL | Media plan |
|---|---|---|---|---|
| `meja-os` | MEJA OS: Multi-role restaurant & café operating system | Fullstack Developer | None public | Temporary client-side dummy seed (reverted after capture); dashboard, kitchen, QR menu screenshots + ~25s demo video |
| `propterra` | PropTerra: AI-powered property management & booking platform | Fullstack Developer | https://propterra.saas-tech.net/ | Live landing page + local mock dashboard screens |
| `glarewave` | Glarewave: Browser-based medical imaging (DICOM) viewer | Frontend Developer | https://www.roonz.tech/ar/work/webdicom | Local build + synthetic sample DICOM; viewer screenshots + ~20s demo video |
| `liquid-glass-library` | Liquid Glass: Open-source React component library | Creator & Maintainer | https://lgcl.netlify.app/ · https://github.com/ObaidQatan/liquid-glass-component-library | Live playground captures (dark + light) |
| `indhaj` | Indhaj: Social entrepreneurship & foundation platform | Frontend Developer | None public | Local build/dev UI; temporary dummy data for dashboard/wizard captures (reverted) |
| `verde-cafe` | Verde Café: Editorial café website with menu & reservations | Frontend Developer | None public | Serve static `out/` export; hero, menu/cart, gallery, reservation captures |
| `kodeksia` | Kodeksia: AI medical coding & claims revenue platform | Fullstack Developer | None public | Temporary client-side mock wiring to existing `mock-data.ts` (reverted); dashboard + AI review captures + ~25s demo video |
| `civil-lab` | CivilLab: Civil & building engineering analysis suite | Frontend Developer | None public | Local `apps/civil-web/dist` (IndexedDB + seeded sample project) + existing desktop screenshots + ~20s demo video |
| `moshaar` | Moshaar: Arabic-first team chat & AI workspace | Fullstack Developer | https://moshaar.com/en | Capture live English + Arabic landing pages |
| `abdan-mediator` | Abdan Lab Mediator: Desktop bridge for lab analyzers | Fullstack Developer | https://abdan.co/mediator | Live marketing page + existing Mediator UI renders from `petnic/src/assets/imgs/landing/mediator/` |
| `abdan-lab-system` | Abdan Lab System: Multi-tenant laboratory management system | Fullstack Developer | https://abdan.co/lab-system | Live marketing page + existing `lab-dashboard-*.png` screens from `petnic` |

## Implementation details

- **Data:** Add 11 entries to `src/lib/data/portfolio.ts` using project slugs as `id` (existing `"1"`–`"15"` untouched). Titles and descriptions stay English in `portfolio.ts`, matching the current convention where `t(project.title)` / `t(project.description)` look up translation keys.
- **i18n:** Add title + description keys for all 11 projects to `src/messages/en/portfolio.json`, `src/messages/ar/portfolio.json`, and `src/messages/id/portfolio.json`. Arabic uses clean Saudi-lean business Arabic, Arabic commas (`،`), and no em dashes anywhere.
- **Copy:** Follow repo conventions — no em dashes (`—`) in copy, accurate tech tags taken from each project's `package.json`, `liveUrl` / `sourceCodeUrl` omitted where no public URL exists (buttons auto-hide).
- **Media capture:** Use Playwright + cached Chromium (converting recorded `.webm` to H.264 `.mp4` with Playwright's bundled `ffmpeg`). Record at 1440×900 for sharp 16:10 screenshots/crops. Store raw working captures in a temp directory outside the repo; copy only curated, optimized web assets into `public/portfolio/<slug>/`.
- **External repos:** Any temporary mock/dummy-data edits in `meja-os`, `kodeksia`, `indhaj`, or `glarewave` are made only for capture and reverted immediately afterward (`git status` verified clean in those repos).
- **UI:** Keep the existing grid card and modal layout; add the conditional `<video>` block in `Projects.tsx` and extend the `PortfolioItem` type.

## Verification

- `yarn lint` and `yarn build` pass.
- Run the production build locally and verify the portfolio grid, modal video playback, gallery lightbox, Live Demo / Source Code links, and English / Arabic (RTL) / Indonesian translations.
- Verify no temporary changes remain in the external project directories.
