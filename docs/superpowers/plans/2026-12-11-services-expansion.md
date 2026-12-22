# Services Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the portfolio to technical leadership and expand from 2 to 7 service pages with tri-lingual (en/ar/id) client-perspective copy, exact pricing brackets, and a WhatsApp-based "Book a Free 30-Minute Meeting" CTA.

**Architecture:** Three reusable React template components (A: monthly retainer, B: project-based, C: paid partnership) render typed per-service content objects holding en/ar/id strings. Landing-page edits go through the existing `messages/{en,ar,id}/*.json` next-intl files. No new dependencies; no changes to mco/sam pages.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4, next-intl v4, shadcn/ui, lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-11-services-expansion-design.md` (requirements brief: `C:/Users/ogate/Downloads/website_services_implementation_prompt.md`)

## Global Constraints

- **No new npm dependencies.** No framework upgrades.
- **mco/sam no-touch:** never edit `src/components/sections/ManagedCloudOperationsContent.tsx`, `SupportAndMaintenanceContent.tsx`, or the four existing mco/sam route files. Shared-component changes must not alter their rendered output.
- **Existing two services' prices/content unchanged.**
- **Pricing brackets verbatim from the brief** (en/ar/id), `$` amounts stay LTR inside Arabic text (`dir="ltr"` spans). `+` means "can exceed" — never show a max where the brief uses `+`.
- **CTA honesty:** meeting is intro-only (not a free audit/review/quote), no purchase obligation, final estimate follows discovery, post-payment steps shown, no full-upfront implication. Technical Co-founder explicitly paid, no equity.
- **No invented facts:** no booking URLs, testimonials, metrics, employers, skills, or project details. Template B "examples/proof" section renders only where existing portfolio content honestly supports it — otherwise omit.
- **Do not advertise the $8/hour rate** on new service pages.
- WhatsApp number `917899359479`, email `ogaten27@gmail.com` (from `Contact.tsx:25-26`).
- All user-facing text in en/ar/id; Arabic RTL must render correctly (dir is set on `<html>`; check card/table alignment).
- Use `cn()` from `@/lib/utils`; named exports for components; match existing file conventions.
- Verify each task with `yarn lint` and `yarn build` (no test framework exists).
- Commit after each task.

## Review Focus

1. **Arabic RTL pricing strings** — `$1,800+` and `$500–$700/month` reordering inside RTL flow; expect `dir="ltr"` isolation so digits/`+`/`–` never flip (Task 1 ServiceCta + Task 2 tier rendering; smoke-check `/ar/pricing/fractional-cto`).
2. **Language switching from new service pages** — switching locale must land on the equivalent localized route, not the root fallback; routes exist in both trees.
3. **Small-print readability** — meeting explanation must be visually secondary but readable (not low-contrast tiny) on all screen sizes; check on mobile width.
4. **mco/sam regression** — shared markdown/styles edits could leak; final `git diff main...reposition` on the four no-touch files must be empty.
5. **WhatsApp CTA honesty** — prefilled message must say the meeting is a free 30-minute intro, not an audit/review; no fabricated confirmation ("booking confirmed") anywhere.

---

### Task 1: Shared service types, CTA component, contact constants

**Files:**
- Create: `src/lib/data/services/types.ts`
- Create: `src/lib/data/services/contact.ts`
- Create: `src/components/services/ServiceCta.tsx`
- Create: `src/components/services/index.ts` (barrel: exports ServiceCta + types re-export)

**Interfaces (produces — later tasks depend on these exact shapes):**

```ts
// types.ts
export type L10n<T> = Record<"en" | "ar" | "id", T>;
export interface ServiceTier { name: string; involvement: string; price: string; description: string; features: string[] }
export interface FaqItem { q: string; a: string }
export interface CtaContent {
  serviceName: string;                       // e.g. "Fractional CTO" (localized)
  buttonLabel: string;                       // "Book a Free 30-Minute Meeting" (localized)
  smallPrint: string;                        // the brief's §6 small-print, translated
  afterPayment: { heading: string; steps: string[] };
}
// Template A — Fractional CTO, AI Development Supervision
export interface RetainerContent {
  cta: CtaContent;
  hero: { title: string; subtitle: string };
  whoFor: { heading: string; items: string[] };
  problem: { heading: string; items: string[] };
  whatToExpect: { heading: string; paragraphs: string[] };
  responsibilities: { heading: string; includedHeading: string; included: string[]; excludedHeading: string; excluded: string[] };
  deliverables: { heading: string; items: string[] };
  plans: { heading: string; intro: string; tiers: ServiceTier[]; note: string };
  howItWorks: { heading: string; steps: string[] };
  faq: { heading: string; items: FaqItem[] };
}
// Template B — AI Code Rescue, Legacy Software Modernization
export interface ProjectContent {
  cta: CtaContent;
  hero: { title: string; subtitle: string };
  warningSigns: { heading: string; items: string[] };
  whatAddressed: { heading: string; items: string[] };
  whatToExpect: { heading: string; paragraphs: string[] };
  assessment: { heading: string; paragraphs: string[] };
  process: { heading: string; phases: { title: string; description: string }[] };
  deliverables: { heading: string; items: string[] };
  pricing: { heading: string; intro: string; groups: { groupName: string; groupNote: string; tiers: ServiceTier[] }[]; note: string };
  examples?: { heading: string; paragraphs: string[] };  // omit unless honestly supported
  faq: { heading: string; items: FaqItem[] };
}
// Template C — Technical Co-founder
export interface PartnershipContent {
  cta: CtaContent;
  hero: { title: string; subtitle: string };
  whoFor: { heading: string; items: string[] };
  whatToExpect: { heading: string; paragraphs: string[] };
  whatIBring: { heading: string; items: string[] };
  responsibilities: { heading: string; partnerHeading: string; partner: string[]; clientHeading: string; client: string[] };
  engagementModel: { heading: string; paragraphs: string[] };
  howWeWork: { heading: string; steps: string[] };
  pricing: { heading: string; intro: string; tiers: ServiceTier[]; note: string };
  faq: { heading: string; items: FaqItem[] };
}
```

```ts
// contact.ts
export const WHATSAPP_NUMBER = "917899359479";
export const CONTACT_EMAIL = "ogaten27@gmail.com";
export function whatsappMeetingLink(serviceName: string, locale: "en"|"ar"|"id"): string
// builds https://wa.me/<number>?text=<encodeURIComponent(message)> where the message
// (per locale) requests a FREE 30-MINUTE INTRODUCTORY MEETING about serviceName —
// intro only, no audit/review promise. en draft: "Hello! I'd like to book a free
// 30-minute introductory meeting to discuss the <serviceName> service."
```

```tsx
// ServiceCta.tsx — "use client"; named export ServiceCta
interface ServiceCtaProps { cta: CtaContent; locale: "en" | "ar" | "id" }
```
Renders: (a) primary button-styled `<a>` → `whatsappMeetingLink(cta.serviceName, locale)` labeled "Book a Free 30-Minute Meeting" (localized via the `cta` content where the template supplies the label — add `cta.buttonLabel: string` to `CtaContent`), wrapped in `CursorTrigger` like `Button` does; (b) small secondary `mailto:` link with prefilled subject (email as fallback contact); (c) the `smallPrint` paragraph in `text-xs`/`text-sm` muted but AA-contrast-readable text; (d) "What happens after payment" block: heading + ordered list of `afterPayment.steps`. Wrap all price-like content from content objects in `<span dir="ltr">` where the template renders tiers (templates' job, Task 2-7), but ServiceCta itself has no prices.

**Copy rules for the en/ar/id strings (applies to every content task):** follow the brief's §7 messaging direction and §5 pricing tables verbatim; concise client-perspective language; Arabic written naturally (not literal), technical terms (CTO, AI, API) kept; Indonesian natural; meaning identical across locales.

- [ ] **Step 1: Create `types.ts`, `contact.ts`, `ServiceCta.tsx`, barrel `index.ts` per the interfaces above**

- [ ] **Step 2: Verify build**

Run: `yarn lint && yarn build`
Expected: passes (new files unused elsewhere — must not break build; unused-export lint errors: re-export types via barrel so TS is satisfied).

- [ ] **Step 3: Commit**

```bash
git add src/lib/data/services src/components/services
git commit -m "feat(services): shared types, contact constants, and ServiceCta component"
```

---

### Task 2: Template A renderer + Fractional CTO page (routes, metadata)

**Files:**
- Create: `src/components/services/RetainerPage.tsx`
- Create: `src/lib/data/services/fractionalCto.ts`
- Create: `src/app/[locale]/pricing/fractional-cto/page.tsx`
- Create: `src/app/pricing/fractional-cto/page.tsx`

**Interfaces:**
- Consumes: `RetainerContent`, `L10n`, `ServiceCta`, `ServiceTier` from Task 1.
- Produces: `export function RetainerPage({ content, locale }: { content: RetainerContent; locale: "en" | "ar" | "id" })` — the exact component Tasks 4 reuses.
- Produces: `export const fractionalCtoContent: L10n<RetainerContent>` from `fractionalCto.ts`.

- [ ] **Step 1: Write `RetainerPage.tsx` — sections in order:** hero (h1 title + subtitle + inline ServiceCta), whoFor, problem, whatToExpect, responsibilities (two-column included/excluded card), deliverables, plans (tier cards: name, involvement, price in `dir="ltr"` span, description, features list), howItWorks (numbered steps), faq (expandable — build a minimal accordion with a `useState` + button, styled like existing cards; no new dep), closing ServiceCta. Semantic headings h1→h2→h3, `id` anchors optional.

- [ ] **Step 2: Write `fractionalCto.ts`** — en/ar/id `RetainerContent`. Pricing tiers verbatim from brief §5: Advisory 4–6h $500–$700/month; Active leadership 8–12h $900–$1,400/month; Extensive leadership 16–24h $1,800+/month. Descriptions distinguish occasional guidance vs regular oversight vs broad ownership. `plans.note` states: estimates, final quote after free 30-min meeting + discovery, scope/timeline/payment terms provided before proceeding. FAQ covers availability, communication, scope, payment, engagement. `cta.afterPayment.steps` (retainer variant): approve proposal → initial payment per agreed terms → engagement confirmed, onboarding → access/channels arranged → work starts with progress updates and review points.

- [ ] **Step 3: Write both route pages.** Localized: follows existing pattern at `src/app/[locale]/pricing/mco/page.tsx:12-28` (awaits `params`, `LanguageSelector` row) but renders `<RetainerPage content={fractionalCtoContent[locale]} locale={locale} />`; `generateMetadata` using `getTranslations("common")` → title `t("appName") + " | " + t("fractionalCto")`, plus a localized `description`. Root fallback: `locale="en"`, no selector, English metadata. Validate locale: `if (!(locale in fractionalCtoContent)) notFound()`.

- [ ] **Step 4: Add nav label keys** — add to `src/messages/en/common.json`, `ar`, `id`: `"fractionalCto"`, `"aiDevelopmentSupervision"`, `"aiCodeRescue"`, `"legacySoftwareModernization"`, `"technicalCoFounder"` (translated service names; all five now, used by later tasks). Also `"bookFreeMeeting"`, `"orEmailMe"`, `"whatHappensAfterPayment"` (CTA labels, 3 locales).

- [ ] **Step 5: Verify**

Run: `yarn lint && yarn build`, then `yarn dev` in background and `curl -s http://localhost:3000/en/pricing/fractional-cto | grep -c "500"` (price visible) and same for `/ar/pricing/fractional-cto` (contains Arabic hero title) and `/pricing/fractional-cto`. Kill dev server.
Expected: build passes; pages return 200 with expected content.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(services): template A renderer and Fractional CTO page"
```

---

### Task 3: AI Development Supervision page (reuses Template A)

**Files:**
- Create: `src/lib/data/services/aiDevelopmentSupervision.ts`
- Create: `src/app/[locale]/pricing/ai-development-supervision/page.tsx`
- Create: `src/app/pricing/ai-development-supervision/page.tsx`

**Interfaces:**
- Consumes: `RetainerPage`, `RetainerContent`, `L10n` (Task 2); label keys from Task 2 Step 4.
- Produces: `export const aiDevelopmentSupervisionContent: L10n<RetainerContent>`.

- [ ] **Step 1: Write `aiDevelopmentSupervision.ts`** — tiers verbatim: Light oversight 4h $300–$400/month; Regular supervision 8h $500–$750/month; Intensive supervision 16h $1,000+/month. `responsibilities.excluded` must state: no unlimited monitoring, no instant availability, no responsibility for un-reviewed code. Copy per brief messaging: "AI helps your team build faster, but you are unsure whether the generated code is reliable, secure, maintainable…".

- [ ] **Step 2: Write both route pages** — same pattern as Task 2 Step 3 (title key `aiDevelopmentSupervision`, localized description).

- [ ] **Step 3: Verify** — `yarn lint && yarn build`; smoke `curl` `/en/pricing/ai-development-supervision` and `/id/pricing/ai-development-supervision` (Indonesian hero present).

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(services): AI Development Supervision page"
```

---

### Task 4: Template B renderer + AI Code Rescue page

**Files:**
- Create: `src/components/services/ProjectPage.tsx`
- Create: `src/lib/data/services/aiCodeRescue.ts`
- Create: `src/app/[locale]/pricing/ai-code-rescue/page.tsx`
- Create: `src/app/pricing/ai-code-rescue/page.tsx`

**Interfaces:**
- Consumes: Task 1 + route pattern from Task 2.
- Produces: `export function ProjectPage({ content, locale }: { content: ProjectContent; locale: "en"|"ar"|"id" })` (Task 6 reuses).
- Produces: `export const aiCodeRescueContent: L10n<ProjectContent>`.

- [ ] **Step 1: Write `ProjectPage.tsx`** — sections in order: hero + ServiceCta, warningSigns, whatAddressed, whatToExpect, assessment, process (phase cards), deliverables, pricing (renders each `pricing.groups[]` as a labeled tier group — AI Code Rescue has TWO groups: "Technical assessment" and "Repair & productionization", each with its `groupNote`), examples (only if `content.examples` present), faq, closing ServiceCta.

- [ ] **Step 2: Write `aiCodeRescue.ts`** — assessment group verbatim: Small 4–6h $250–$350; Medium 8–14h $450–$750; Complex 16–30h $900+. Repair group verbatim: Isolated fixes 10–20h $500–$1,000; Stabilization 20–50h $1,000–$2,500; Productionization 50–100h $2,500+. `pricing.note`: assessment is paid and separate from repair; repair estimated after assessment based on issues found; lowest tier is not a comprehensive audit; final estimate after the free 30-min meeting + discovery. Client deliverable from assessment: findings, prioritized risks/issues, technical recommendations, practical repair plan. FAQ must clarify the free meeting ≠ free technical consultation/audit/code review. `examples`: OMIT (no honest mapping confirmed) — leave `examples` undefined.

- [ ] **Step 3: Route pages** (title key `aiCodeRescue`) — Task 2 Step 3 pattern.

- [ ] **Step 4: Verify** — `yarn lint && yarn build`; smoke `/en/pricing/ai-code-rescue` (both pricing groups visible: "250" and "2,500"), `/ar/pricing/ai-code-rescue`.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(services): template B renderer and AI Code Rescue page"
```

---

### Task 5: Legacy Software Modernization page (reuses Template B)

**Files:**
- Create: `src/lib/data/services/legacyModernization.ts`
- Create: `src/app/[locale]/pricing/legacy-software-modernization/page.tsx`
- Create: `src/app/pricing/legacy-software-modernization/page.tsx`

**Interfaces:**
- Consumes: `ProjectPage`, `ProjectContent` (Task 4); label keys (Task 2).
- Produces: `export const legacyModernizationContent: L10n<ProjectContent>`.

- [ ] **Step 1: Write `legacyModernization.ts`** — single pricing group verbatim: Focused component 40–80h $2,000–$4,000; Multiple modules 80–160h $4,000–$8,000; Major modernization 160–320h $8,000–$16,000; Larger transformations 320+h $16,000+. `pricing.note`: estimate depends on existing architecture, code quality, integrations, data, migration needs, testing requirements, downtime constraints; brackets are planning estimates, not a promise that complete migration is included at the lowest price. Process phases: assessment → plan → phased implementation → testing → handover. `examples`: OMIT unless existing portfolio text honestly supports a modernization claim — verify against `src/lib/data/portfolio.ts` descriptions first; if none fits, leave undefined (expected).

- [ ] **Step 2: Route pages** (title key `legacySoftwareModernization`).

- [ ] **Step 3: Verify** — `yarn lint && yarn build`; smoke `/en/pricing/legacy-software-modernization` and `/id/...`.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(services): Legacy Software Modernization page"
```

---

### Task 6: Template C renderer + Technical Co-founder page

**Files:**
- Create: `src/components/services/PartnershipPage.tsx`
- Create: `src/lib/data/services/technicalCoFounder.ts`
- Create: `src/app/[locale]/pricing/technical-co-founder/page.tsx`
- Create: `src/app/pricing/technical-co-founder/page.tsx`

**Interfaces:**
- Consumes: Task 1 + route pattern from Task 2.
- Produces: `export function PartnershipPage({ content, locale }: { content: PartnershipContent; locale: "en"|"ar"|"id" })`.
- Produces: `export const technicalCoFounderContent: L10n<PartnershipContent>`.

- [ ] **Step 1: Write `PartnershipPage.tsx`** — sections: hero + ServiceCta, whoFor, whatToExpect, whatIBring, responsibilities (two-column: what the partner owns / what remains the client's), engagementModel, howWeWork (steps: free intro meeting → discovery → written scope & proposal → agreement → payment → onboarding → execution → progress reviews), pricing tiers, faq, closing ServiceCta.

- [ ] **Step 2: Write `technicalCoFounder.ts`** — tiers verbatim: Limited 20–30h $1,800–$2,500/month; Active 40–60h $3,000–$4,500/month; Extensive 60–80h $4,500+/month. `pricing.note`: larger commitments quoted beyond displayed brackets; **all engagements are paid; this is a paid technical partnership with no equity arrangement** (state in `engagementModel.paragraphs` too, in all three locales, unambiguously). FAQ addresses the no-equity/paid model directly.

- [ ] **Step 3: Route pages** (title key `technicalCoFounder`).

- [ ] **Step 4: Verify** — `yarn lint && yarn build`; smoke `/en/pricing/technical-co-founder`, `/ar/pricing/technical-co-founder`.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(services): template C renderer and Technical Co-founder page"
```

---

### Task 7: Sidebar — all seven services in "My Services"

**Files:**
- Modify: `src/components/layout/Sidebar.tsx:30-33` (services array), `:122-140` (rendering, only if structure needs it)

**Interfaces:**
- Consumes: label keys from Task 2 Step 4 (`managedCloudOperations`, `supportAndMaintenance` already exist).
- Produces: nothing later tasks need.

- [ ] **Step 1: Extend the `services` array** with five entries: `{ id: "fractional-cto", icon: <Lucide pick, e.g. UserCog> }, { id: "ai-code-rescue", icon: <e.g. LifeBuoy> }, { id: "ai-development-supervision", icon: <e.g. ScanEye> }, { id: "technical-co-founder", icon: <e.g. Handshake> }, { id: "legacy-software-modernization", icon: <e.g. RefreshCw> }`, `label` = the new common.json keys. Keep `href={`/pricing/${item.id}`}` and existing `target="_blank"` behavior unchanged.

- [ ] **Step 2: Verify** — `yarn lint && yarn build`; smoke the landing page `/en` HTML contains all five new `/pricing/` hrefs.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(nav): list all seven services in sidebar"
```

---

### Task 8: Services landing section (7 cards) + page insertion

**Files:**
- Create: `src/components/sections/Services.tsx`
- Modify: `src/app/[locale]/(main)/page.tsx:16-26`
- Modify: `src/messages/{en,ar,id}/common.json`

**Interfaces:**
- Consumes: label keys from Task 2 Step 4; existing card styling language (match `Projects.tsx` card borders/hover).
- Produces: `export function Services()` — consumed by `page.tsx`.

- [ ] **Step 1: Add message keys (3 locales):** `servicesHeading` ("Services"), `servicesIntro` (one-line client-perspective intro), and per-service `servicesCard.*` short descriptions (5 new ones; mco/sam reuse existing short descriptions or add `servicesCard.mco`/`servicesCard.sam` client-perspective one-liners without changing mco/sam page content).

- [ ] **Step 2: Write `Services.tsx`** — `"use client"`, `useTranslations("common")`; heading + grid of 7 cards (1 col mobile, 2 md, 3 lg is a reasonable call). Each card: Lucide icon, service name (localized), one-two sentence client-perspective description, link "Learn more →" to `/pricing/{slug}` (localized `Link` from `@/i18n/routing`; **no** `target="_blank"` — same-tab from cards, per design), wrapped in `CursorTrigger`. Include mco/sam cards pointing at `/pricing/mco`, `/pricing/sam`.

- [ ] **Step 3: Insert `<Services />` between `<Hero />` and `<Skills />` in `page.tsx`.**

- [ ] **Step 4: Verify** — `yarn lint && yarn build`; smoke `/en` HTML: services heading present, 7 `/pricing/` card links, order Hero→Services→Skills (check HTML sequence).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(landing): services section with seven cards"
```

---

### Task 9: Hero repositioning to technical leadership

**Files:**
- Modify: `src/messages/{en,ar,id}/common.json` (`item.*`, `feature.*`, and hero-adjacent keys)
- Modify: `src/app/[locale]/(main)/layout.tsx:36` (description metadata)
- Modify: `src/components/layout/JSONLD.tsx` ("Senior Full-stack Engineer" → leadership-consistent wording)

**Interfaces:**
- Consumes/Produces: no cross-task interfaces.

- [ ] **Step 1: Rewrite hero copy (en, then ar, id):** keep `hiObaidHere` and waving-hand emoji behavior; roles chips (`item.*`) shift from "-🖥️ Web Developer" style to leadership+build mix, e.g. "Technical Leader & Full-stack Engineer", "Software Architect", "Engineering Delivery Owner" — only claims supported by existing content (developer experience + leadership positioning per brief §3). Features (`feature.*`): learning passion may stay, but at least two features must reflect: turning business requirements into working software, architecture & technology decisions, leading/supervising developers and AI-assisted development, delivering & maintaining production software. Keep emoji-prefix format (Hero strips/swaps them in Premium mode). Arabic/Indonesian natural equivalents.

- [ ] **Step 2: Sync metadata** — `(main)/layout.tsx` description and JSONLD job title/description to the same positioning ("experienced technical leader…"), consistent with each other.

- [ ] **Step 3: Verify** — `yarn lint && yarn build`; smoke `/en` hero contains new role text; `/ar` hero renders Arabic roles with `dir="rtl"` on `<html>`.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(hero): reposition intro as technical leadership"
```

---

### Task 10: Skills — categories, remove percentage bars

**Files:**
- Modify: `src/lib/data/profile.ts` (skill data shape)
- Modify: `src/components/sections/Skills.tsx:80` (Progress removal, category rendering)
- Modify: `src/messages/{en,ar,id}/profile.json` (category labels)

**Interfaces:**
- Consumes/Produces: none cross-task. Existing `skill.*` name keys stay.

- [ ] **Step 1: Re-group skills in `profile.ts`** into categories using only technologies actually present (current `favouriteSkills`/`otherSkills` lists — read the file; typical split: Frontend (React/Next/Tailwind/TS…), Backend (Node/Laravel/etc. as present), Databases (…as present), Infrastructure/DevOps (…as present), AI-assisted engineering (…only if actually present; if no AI tools exist in the data, create no AI category and do not invent one). New exported shape, e.g. `export const skillCategories: { key: string; skills: Skill[] }[]` with `key` matching new `profile.json` label keys (`skillCat.frontend`, etc.).

- [ ] **Step 2: Update `Skills.tsx`** — render one block per category (heading + skill chips/icons as currently styled), **remove `<Progress value={field.level} />`** and any percentage rendering; remove unused imports. If `fieldOfInterest` levels feed the Progress bars, remove the Progress usage there too; keep the section if it renders without percentages.

- [ ] **Step 3: Add `skillCat.*` labels to `profile.json` in 3 locales.**

- [ ] **Step 4: Verify** — `yarn lint && yarn build` (unused `level` field: either remove it from the interface/data or leave the data but unused field is fine if TS strict doesn't complain about unused *data* — it doesn't; just ensure no unused *imports*). Smoke `/en` contains category headings, no percentage text.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(skills): group into categories, remove proficiency bars"
```

---

### Task 11: Experience & Portfolio presentation polish

**Files:**
- Modify: `src/messages/{en,ar,id}/profile.json` (`workExperienceContent.*` only where English source lines in `src/lib/data/profile.ts` already support it — keys are the English lines themselves)
- Modify: `src/messages/{en,ar,id}/portfolio.json` and/or `src/lib/data/portfolio.ts` descriptions (only where existing info supports clearer functionality framing)

**Interfaces:**
- Consumes/Produces: none.

- [ ] **Step 1: Read `src/lib/data/profile.ts` experience entries.** Where existing `descriptionLines` already mention leadership, architecture, mentoring, client communication, or delivery ownership, ensure the rendered presentation emphasizes them (e.g., ordering/labels via `profile.json` presentation keys or CSS prominence in `Experience.tsx` — minimal change). **Do not add, reword-facts-into-existence, or invent employers/titles/dates/achievements.** If nothing supports a leadership bullet for a role, that role stays as-is.

- [ ] **Step 2: Portfolio** — for each `portfolio.ts` item, ensure the description (EN text used as i18n key, with `ar`/`id` values in `portfolio.json`) communicates what the product does and the business problem it addresses **using only details already present**; where a description is already clear, leave it byte-identical. No prioritization/reordering of projects.

- [ ] **Step 3: Verify** — `yarn lint && yarn build`; smoke `/en` experience and projects sections render.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(content): clarify experience and portfolio presentation"
```

---

### Task 12: Contact — "Book a Free 30-Minute Meeting" primary CTA

**Files:**
- Modify: `src/components/sections/Contact.tsx:130-142`
- Modify: `src/messages/{en,ar,id}/common.json`

**Interfaces:**
- Consumes: `whatsappMeetingLink` from Task 1; keys from Task 2 Step 4.

- [ ] **Step 1: Add keys (3 locales):** reuse `bookFreeMeeting`; add `meetingSmallPrint` — the brief's §6 small-print paragraph translated naturally (discuss goals/situation/requirements/fit → receive proposed scope, timeline, final price → work begins after proposal approved, agreement confirmed, initial payment received). It must be readable (`text-xs sm:text-sm`, muted-foreground — verify contrast, not `text-muted/50`).

- [ ] **Step 2: Update `Contact.tsx`** — primary CTA becomes "Book a Free 30-Minute Meeting" → `whatsappMeetingLink("general intro", locale)` (service-agnostic message; mention services generally). Keep existing `sayHello` mailto button as secondary, email row, WhatsApp row, location, socials, footer links untouched. Small-print paragraph directly below the primary CTA.

- [ ] **Step 3: Verify** — `yarn lint && yarn build`; smoke `/en` contact contains `wa.me/917899359479` and the small-print; `/ar` contact has Arabic small-print, RTL.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(contact): book-a-meeting primary CTA with small print"
```

---

### Task 13: Full verification & regression sweep

**Files:** none (verification only)

- [ ] **Step 1: Lint + build** — `yarn lint && yarn build` clean.

- [ ] **Step 2: mco/sam no-touch diff** —

```bash
git diff main...reposition -- \
  src/components/sections/ManagedCloudOperationsContent.tsx \
  src/components/sections/SupportAndMaintenanceContent.tsx \
  src/app/\[locale\]/pricing/mco src/app/\[locale\]/pricing/sam \
  src/app/pricing/mco src/app/pricing/sam
```
Expected: empty output. If not, revert unintended changes (verify against main branch name actually used — check `git branch -a`; adjust `main` accordingly).

- [ ] **Step 3: Route smoke matrix** — with `yarn dev`: curl all 7 services × {`/en/...`, `/ar/...`, `/id/...`, root `/pricing/...`} = 28 URLs; expect 200s. Spot-check each new page contains: a `wa.me` link, the small-print, at least one price from the correct bracket, and (ar pages) `dir="rtl"`.

- [ ] **Step 4: Language-switch check** — on `/en/pricing/fractional-cto`, the `LanguageSelector` must produce `/ar/pricing/fractional-cto` and `/id/pricing/fractional-cto` (inspect the selector's hrefs in HTML). If it drops the path (goes to `/ar` home), fix the selector usage on new pages (it works on mco/sam — mirror that exactly).

- [ ] **Step 5: Responsive/RTL spot check** — at mobile width (resize or devtools; acceptable: reason from markup + one screenshot via browser if available), small-print readable, tier cards stack, Arabic prices LTR.

- [ ] **Step 6: Honesty grep** — `grep -ri "equity\|free audit\|free code review\|booking confirmed" src/components/services src/lib/data/services` — expect only the no-equity disclaimers and FAQ clarifications; nothing promising free audits or fake confirmations.

- [ ] **Step 7: Final commit** (any fixes from steps above) + summary of files changed, routes added, checks performed, and anything untestable.
