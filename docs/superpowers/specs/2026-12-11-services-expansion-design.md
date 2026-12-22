# Design: Website Services Expansion & Repositioning

Date: 2026-12-11 · Branch: `reposition` · Repo: `obaid-qatan`

## Intent & why

Reposition the portfolio from "developer for hire" to "experienced technical leader who builds software, leads engineering, and owns delivery" — and expand from 2 service pages to 7, with client-perspective copy, public pricing brackets, and a consistent "book a free 30-minute intro meeting" flow, in English, Arabic (RTL), and Indonesian.

This is an extension, not a redesign. Existing mco/sam pages, visual identity, brand modes, and localization stay untouched.

## Decisions confirmed with site owner (2026-12-11)

- AI (the builder) drafts all en/ar/id service copy and the new hero wording; site owner reviews on rendered pages and we iterate on anything that sounds off.
- Skills percentage bars removed (with `level` field), categories only.
- Sidebar service links keep `target="_blank"` for all 7 services.

## Goals

- Hero/profile intro reads as technical leadership + delivery ownership (keeps photo, socials, not AI-only).
- New `Services` section on the landing page: after Hero, before Skills; 7 cards (name, client-perspective blurb, link).
- 5 new dedicated service pages, one of 3 content templates, fully tri-lingual.
- Sidebar "My Services" group lists all 7 under existing grouping; cards and links share canonical routes.
- Skills regrouped into categories; no proficiency percentages invented (data has none).
- Portfolio presentation explains functionality/business problems without inventing details or prioritizing projects.
- Contact: "Book a Free 30-Minute Meeting" becomes primary CTA; email/WhatsApp/socials remain.

## Non-goals / anti-goals

- No redesign, no new stack, no new dependencies, no middleware changes.
- No changes to mco/sam content, prices, plans, or behavior.
- No invented booking URL, calendar integration, testimonials, case studies, metrics, employers, or project details.
- No equity implications on Technical Co-founder (explicitly a paid partnership).
- No advertising the $8/hour rate on new service pages.
- No max price where guidance uses `+`.

## Constraints

- Next.js 16 App Router, next-intl v4, Tailwind v4, shadcn components, `cn()` helper.
- Routes must exist under both `src/app/[locale]/pricing/*` and root fallback `src/app/pricing/*` (existing convention).
- RTL-correct Arabic everywhere; LTR for en/id.
- SEO: `generateMetadata` pattern per page (title + description, localized).
- Build, lint must pass; routes tested in all 3 locales.

## Approaches (chosen in conversation)

1. **Structured React template components** (CHOSEN): three reusable template component sets (A: monthly retainer, B: project-based, C: paid partnership) + per-service content objects holding en/ar/id strings. Reusable `ServiceCta` component (WhatsApp CTA + small-print + post-payment steps). mco/sam untouched.
   - Rejected: pure Markdown per page (existing convention) — 10–11 sections, CTAs, accordions, and small-print don't fit GFM; FAQ/cards would degrade.
   - Rejected: next-intl JSON messages for all copy — diverges from the existing hardcoded-content convention for service pages and adds huge JSON volume; landing-page edits still use message keys where they already do.
2. **Booking CTA = prefilled WhatsApp message** (CHOSEN): `https://wa.me/917899359479?text=<url-encoded>` with service-specific text requesting the free 30-minute meeting. Email (`mailto:` prefilled) offered as a small secondary option in the same CTA block. No booking URL invented.
   - Rejected: email-only (user prefers WhatsApp), booking-service integration (none exists; inventing URLs is forbidden).

## Routes & navigation

New canonical routes (both localized + root fallback), slug style matching existing lowercase convention:

| Service | Template | Route |
|---|---|---|
| Fractional CTO | A | `/pricing/fractional-cto` |
| AI Development Supervision | A | `/pricing/ai-development-supervision` |
| AI Code Rescue | B | `/pricing/ai-code-rescue` |
| Legacy Software Modernization | B | `/pricing/legacy-software-modernization` |
| Technical Co-founder | C | `/pricing/technical-co-founder` |

- Sidebar `services` array gains 5 entries (Lucide icons, `common.json` label keys in en/ar/id). Links stay `/pricing/{id}` (no `target="_blank"` change — keep existing behavior).
- Services section cards link to the same routes.

## Architecture

```
src/components/services/
  ServiceCta.tsx            // WhatsApp primary CTA + mailto secondary + small-print meeting explanation + post-payment steps
  template-a/RetainerPage.tsx   // hero, who-for, problem, what-to-expect, responsibilities/scope, deliverables, plans, how-it-works, faq, cta
  template-b/ProjectPage.tsx    // hero, warning-signs, what-addressed, what-to-expect, assessment, execution-process, deliverables, pricing, examples, faq, cta
  template-c/PartnershipPage.tsx// hero, who-for, what-to-expect, what-i-bring, responsibilities, engagement-model, how-we-work, pricing, faq, cta
  faq.tsx, section helpers as needed (reuse shadcn Accordion if present, else simple <details> or existing components)
src/lib/data/services/
  fractionalCto.ts, aiDevelopmentSupervision.ts, aiCodeRescue.ts, legacyModernization.ts, technicalCoFounder.ts
  // each exports { en, ar, id } content objects typed against the template's content interface
src/app/[locale]/pricing/{slug}/page.tsx  ×5   (+ root fallbacks ×5)  with generateMetadata
src/components/sections/Services.tsx        // new landing section, 7 cards
```

Content objects define a typed shape per template (headline, paragraphs, string lists, tier arrays `{name, involvement, price, description, features[]}`, faq `{q,a}[]`). Rendering, icons, and layout live in the template components; content stays data. Arabic strings written natively; templates rely on Tailwind logical properties / existing RTL handling (dir is set on `<html>`; verify alignment of cards/tables/lists).

Pricing: exact brackets from the brief, rendered as tier cards/tables. Assessment vs repair pricing shown as two separate blocks on AI Code Rescue. "What happens after payment" steps adapted per engagement type (retainer: monthly payment; project: deposit/milestones). **Arabic pricing strings keep prices LTR** (`$500–$700`, `$1,800+`) inside RTL flow — use `dir="ltr"` spans/unicode isolation for price ranges so the `–`/`+` and digits don't reorder.

**Template B "Examples / proof" honesty rule:** this section renders only where existing portfolio content genuinely supports a claim (real project, real description). If no honest mapping exists for AI Code Rescue or Legacy Modernization, the section is omitted — never fabricated.

## Landing page changes

- `Hero.tsx` copy via `common.json` keys: rework roles/features/description to leadership positioning; keep photo, socials, waving hand. Update `description` in `(main)/layout.tsx` and JSONLD to match new positioning (currently inconsistent "Developer" vs "Engineer").
- `Services.tsx` inserted between Hero and Skills in `page.tsx`. Cards reuse existing card language (borders, hover, CursorTrigger per project convention).
- `Skills.tsx` + `profile.ts`/`profile.json`: group existing skills into categories (Frontend, Backend, Databases, Infrastructure, AI-assisted engineering) — only technologies actually present. **Remove the existing proficiency Progress bars** (`Skills.tsx:80` renders `Progress` from `field.level` in profile.ts) — the brief requires removing percentage-based indicators. Remove the now-unused `level` field and Progress import; keep any non-percentage presentation. Category labels added to `profile.json` in 3 locales.
- `Experience.tsx` + `profile.json`: keep facts; adjust presentation (icons/labels per line exist already via `workExperienceContent.*`) to surface leadership/architecture/mentoring/client-communication lines where present in existing content. No invented facts.
- `Projects.tsx` + `portfolio.json`: keep items/visuals; where existing descriptions support it, ensure functionality/business-problem framing is clear. No new details; no prioritization.
- `Contact.tsx` + `common.json`: add "Book a Free 30-Minute Meeting" primary CTA (WhatsApp prefilled) + small-print meeting explanation; keep sayHello/email rows/socials.

## i18n plan

- New landing-section strings, nav labels, CTA strings: `common.json` ×3 locales.
- Skills category labels, experience presentation labels: `profile.json` ×3.
- Portfolio rewording (if any): `portfolio.json` ×3 using existing key-is-English convention.
- New service pages: en/ar/id content objects in the data files. Arabic native translation with correct RTL; technical terms (CTO, AI, API, code review) kept as appropriate per brief.

## CTA honesty rules (enforced in copy)

Meeting = intro only, not a free audit/review/quote; no purchase obligation; final estimate follows discovery; post-payment steps shown; no full-upfront implication; scope/proposal/timeline/price before proceeding.

## Verification

`yarn lint`, `yarn build`; manually check all 7 routes × 3 locales (dev server), RTL rendering, responsive, language switching **including that switching locale from a new service page lands on the equivalent localized route**, CTA links (wa.me prefilled text, mailto), and small-print readability/contrast. **mco/sam rule: no-touch** — verify with `git diff main...reposition -- src/components/sections/ManagedCloudOperationsContent.tsx src/components/sections/SupportAndMaintenanceContent.tsx` returning empty (shared-component changes must not alter rendered output). Report anything untestable.
