# Portfolio Thumbnail Refresh Design

## Intent
Refresh the portfolio cover thumbnails listed by the owner so each one is a precise 16:9 floating UI thumbnail: a pale blurred ambient backdrop, one crisp rounded screenshot card, and a wide soft diffused shadow.

## Goals
- Update covers for MejaOS, Propterra, Propterra booking, Propterra App, CivilLab, Kodeksia, Liquid Glass, Verde Cafe, Abdan Labs, Abdan Lab Mediator, Indhaj, Moshaar, and Moshaar App.
- Use `floating-ui-thumbnail-precise` numeric ranges exactly.
- Preserve existing portfolio data paths unless a new asset path is required.

## Non-goals
- No redesign of the portfolio section.
- No copy or metadata changes.
- No new booking or payment integrations.

## Constraints
- Canvas: 16:9.
- Outer padding: 7%–10% on all sides.
- Backdrop blur: 80px–120px.
- Card radius: 24px–36px.
- Shadow: 16px–28px vertical offset, 56px–80px blur, 10%–16% opacity.
- Foreground screenshot must stay sharp and preserve aspect ratio.
- Do not use the existing `scripts/make-thumb.mjs` values unchanged; its blur, radius, and shadow values are outside the precise spec.

## Approaches considered
1. Reuse `scripts/make-thumb.mjs` for every image. Rejected: its blur/radius/shadow values do not satisfy the precise spec.
2. Create a small batch thumbnail generator that reads a manifest of source screenshots and writes WebP covers. Chosen: repeatable, exact, and avoids adding dependencies because `sharp` is resolvable by Node in this workspace.
3. Manually compose each image in an editor. Rejected: slower and less consistent across 13 projects.

## Decisions
- Generate assets under existing `public/portfolio/...` cover paths, overwriting current `cover.webp` files.
- Update both existing locale cover variants where they exist; use a single cover where the data model only defines one.
- Use the owner-provided files for CivilLab, Moshaar, Moshaar App, and Propterra App.
- Capture fresh screenshots only where the owner specified a different page/state: Propterra booking with more cards/no map hover/no Next.js logo, Abdan Labs `/lab/exams/[id]` with Payment Gateway selected and 3 samples, and Indhaj dashboard with Indhaj News and Recent Projects.
- Verify output by reading back generated images and checking dimensions/appearance; run `yarn lint` or `yarn build` only if `src/lib/data/portfolio.ts` changes.

## Left to the builder
- Exact source-to-output manifest ordering.
- Choosing final in-range values per image for padding, blur, radius, and shadow within the approved ranges.
