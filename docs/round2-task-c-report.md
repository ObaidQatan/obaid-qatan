# Round 2 — Task C Report (SEO/AI-search + hidden Services hub)

## Scope owned
Route/page files, sitemap/robots, and new files only. Content objects in
`src/lib/data/services/*` and `src/components/services/*` were used read-only
(other agents own them).

## C1. SEO + AI-search foundations

### a) `src/app/sitemap.ts` (new)
MetadataRoute.Sitemap with host base `https://obaid.saas-tech.net`:
- Landing: `/en` (priority 1), `/ar`, `/id` (0.9)
- Services hub: `/services`, `/ar/services`, `/id/services` (0.9)
- All 7 services in both trees: `/pricing/{slug}` and `/ar|id/pricing/{slug}` (0.8, monthly)
- Legal: `/privacy-policy`, `/terms-and-conditions` + ar/id variants (0.3, yearly)
- `lastModified` = build date.

### b) `src/app/robots.ts` (new)
Allow all; sitemap at `https://obaid.saas-tech.net/sitemap.xml`.
Base URL matches `src/components/layout/JSONLD.tsx`; no other canonical URL found in repo.

### c) OG/Twitter/canonical metadata — 10 pages modified
Both trees of the 5 new service pages:
`src/app/[locale]/pricing/{fractional-cto,ai-code-rescue,ai-development-supervision,technical-co-founder,legacy-software-modernization}/page.tsx`
and `src/app/pricing/{same}/page.tsx`.

Each `generateMetadata` now returns `alternates` (canonical + en/ar/id language
alternates via shared helper), `openGraph` (title/description/url/type
"website"), `twitter` (card "summary_large_image"). Descriptions reuse the
existing per-locale strings. No `images` added — `public/` has no shareable OG
image.

Shared helper: `src/lib/seo/service-json-ld.tsx` exports `siteBaseUrl`,
`serviceAlternates(slug, locale?)`, and the `ServiceJsonLd` component.

### d) JSON-LD on the 5 service pages (both trees)
`<ServiceJsonLd content={...} path={...}/>` renders a
`<script type="application/ld+json">` with a `@graph` containing:
- schema.org `Service` (name, description, provider = Person "Obaid Qatan",
  url of the page)
- schema.org `FAQPage` built from that locale's `content.faq.items`
  (Question/acceptedAnswer pairs, same language as the page).

Strictly derived from existing content objects; pages remain server components.

## C2. Hidden Services hub

- `src/app/services/page.tsx` + `layout.tsx` (root, English) — layout mirrors
  `src/app/pricing/layout.tsx` (JSONLD + BrandProvider, `lang="en" dir="ltr"`).
- `src/app/[locale]/services/page.tsx` + `layout.tsx` — layout mirrors the
  `[locale]/pricing` layout (locale validation, `lang`/`dir` including RTL for
  `ar`, NextIntlClientProvider).
- `src/components/services-hub.tsx` (new shared renderer, server component):
  - H1 intro paragraph per locale naming all seven services (en/ar/id).
  - mco/sam: short summary using the existing `common.servicesCard.mco/sam`
    and `managedCloudOperations`/`supportAndMaintenance` message strings, with
    links to `/pricing/mco` and `/pricing/sam` — no Markdown copied.
  - Five new services: hero title/subtitle, whoFor items (where present),
    pricing tiers (unified across `plans.tiers` / `pricing.tiers` /
    `pricing.groups[].tiers`), FAQ Q&As, link to full page.
  - Per-locale metadata incl. canonical + language alternates.
- No navigation/footer/card links anywhere (owner decision) — but it IS in the
  sitemap.

## Verification
- `yarn lint` — pass (no warnings).
- `yarn build` — pass; routes `/services`, `/[locale]/services`, `/sitemap.xml`,
  `/robots.txt` all generated.
- Production-server smoke (`yarn start -p 3111`, stopped via TaskStop):
  - `/services`, `/en/services`, `/ar/services`, `/id/services` → 200; all
    seven service names present in HTML; `/ar/services` renders `dir="rtl"`.
  - `/sitemap.xml` serves; contains services + all pricing URLs.
  - `/pricing/fractional-cto` HTML contains `application/ld+json` with one
    `Service` node and one `FAQPage` node.

## Notes / concerns
- `/services` prerenders as dynamic (ƒ) rather than static (likely due to the
  server-component `getTranslations` chain); functionally fine, still served.
- Localized service pages were already dynamic; unchanged.
- Hub pages expose no brand toggle UI, consistent with pricing/legal pages.
