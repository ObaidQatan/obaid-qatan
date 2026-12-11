# AGENTS.md — Obaid Qatan Portfolio

This file contains project-specific context for AI coding agents working on the `obaid-qatan` repository. The project is a personal portfolio and service-pricing website built with Next.js, React, TypeScript, Tailwind CSS, and `next-intl`.

---

## Project Overview

`obaid-qatan` is a multilingual (English, Arabic, Indonesian) portfolio website positioned around technical leadership and engineering delivery. It presents a landing page with sections for hero, services, skills, experience, projects, and contact, plus dedicated service pages for seven services — Managed Cloud Operations, Support & Maintenance, Fractional CTO, AI Code Rescue, AI Development Supervision, Technical Co-founder, and Legacy Software Modernization — and legal content (Privacy Policy, Terms and Conditions). The primary conversion CTA across the site is a WhatsApp-based "Book a Free 30-Minute Meeting" flow (no external booking service).

- **Framework:** Next.js 16.1.1 with the App Router.
- **UI Library:** React 19.2.3, TypeScript 5.
- **Styling:** Tailwind CSS v4, CSS variables, shadcn/ui "new-york" style components.
- **Internationalization:** `next-intl` v4.7.0.
- **Animation:** `framer-motion` / `motion`, plus custom cursor primitives from the `animate-ui` registry.
- **Brand modes:** Two toggleable visual identities — a default "Premium" orange/coal palette and a legacy cyan/bluish-black palette, persisted in `localStorage`.
- **Package Manager:** Yarn (lockfile is `yarn.lock`).

---

## Technology Stack & Runtime Architecture

### Core Dependencies

- `next` — App Router, static/dynamic rendering, image optimization.
- `react`, `react-dom` — React 19.
- `typescript` — strict mode enabled.
- `next-intl` — translations, locale routing, and navigation helpers.
- `next-themes` — dark/light/system theme switching.
- `tailwindcss` v4 with `@tailwindcss/postcss` — utility-first styling.
- `tw-animate-css` — Tailwind animation utilities.
- `@radix-ui/*` primitives — accessible base components.
- `class-variance-authority`, `clsx`, `tailwind-merge` — component variant handling and class merging.
- `lucide-react` — icon library.
- `framer-motion` / `motion` — animations.
- `dayjs` — date formatting.
- `react-markdown` + `remark-gfm` — Markdown rendering for pricing/legal pages.
- `react-photo-view` — image lightbox in the projects section.

### Dev / Tooling Dependencies

- `eslint` v9 with flat config.
- `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`.
- `@types/*` for TypeScript types.

### Runtime Notes

- The project is client-rendered for interactive parts but uses Server Components for pages and layouts where possible.
- There is **no custom server** and no API routes in this repository.
- There are **no tests**, no CI/CD configuration files, and no Docker setup committed.
- External images are loaded through Next.js Image optimization; allowed hostnames are configured in `next.config.mjs`.

---

## Project Structure & Code Organization

```
.obaid-qatan/
├── public/                     # Static assets (favicons, logos, images)
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (metadata only, passthrough)
│   │   ├── not-found.tsx       # 404 page
│   │   ├── [locale]/           # Localized routes
│   │   │   ├── (main)/         # Main portfolio layout + landing page
│   │   │   ├── pricing/        # Service pages (mco, sam, fractional-cto,
│   │   │   │                   # ai-development-supervision, ai-code-rescue,
│   │   │   │                   # technical-co-founder, legacy-software-modernization)
│   │   │   ├── services/       # Hidden SEO/AI-search hub page (all 7 services, no nav links)
│   │   │   └── (legal)/        # Privacy policy & terms and conditions
│   │   ├── pricing/            # Non-localized fallback pricing routes
│   │   ├── services/           # Root fallback services hub
│   │   ├── sitemap.ts          # SEO sitemap (all routes incl. hub)
│   │   ├── robots.ts           # robots.txt
│   │   └── (legal)/            # Non-localized fallback legal routes
│   ├── components/
│   │   ├── animate-ui/         # Custom cursor & tooltip primitives from animate-ui registry
│   │   ├── common/             # Shared components (language selector)
│   │   ├── layout/             # Layout pieces (Navbar, Sidebar, PageWrapper, JSONLD, etc.)
│   │   ├── sections/           # Landing-page sections (Hero, Services, Skills, Experience, Projects, Contact) and Markdown content blocks
│   │   ├── services/           # Service-page templates (RetainerPage, ProjectPage, PartnershipPage) + ServiceCta + shared FaqItem accordion (framer-motion). ServiceCta has a `variant` prop: "compact" (buttons + small print only) for hero placement, "full" (adds the after-payment block) for page end. Service pages carry OpenGraph/canonical metadata and Service+FAQPage JSON-LD.
│   │   ├── brand-provider.tsx  # brand-mode state + next-themes wrapper
│   │   ├── theme-provider.tsx  # next-themes wrapper (kept for compatibility)
│   │   └── ui/                 # shadcn/ui components (button, avatar, badge, dialog, etc.)
│   ├── i18n/
│   │   ├── request.ts          # next-intl request configuration
│   │   └── routing.ts          # Locale definitions + navigation helpers
│   ├── lib/
│   │   ├── utils.ts            # `cn()` class-name helper
│   │   ├── get-strict-context.tsx
│   │   └── data/               # Static data (profile, portfolio)
│   │       └── services/       # Per-service tri-lingual content objects + shared CTA copy + WhatsApp/email contact helpers
│   ├── messages/               # Translation files per locale
│   │   ├── en/                 # English messages
│   │   ├── ar/                 # Arabic messages
│   │   └── id/                 # Indonesian messages
│   ├── styles/
│   │   ├── globals.css         # Tailwind imports, CSS variables, scrollbar, RTL override
│   │   └── markdown.css        # Hardcoded dark theme for Markdown pages
│   ├── types/                  # TypeScript domain types
│   └── proxy.ts                # next-intl middleware export (NOT wired to Next.js)
├── components.json             # shadcn/ui configuration
├── eslint.config.mjs           # ESLint flat config
├── next.config.mjs             # Next.js config + next-intl plugin
├── package.json
├── postcss.config.mjs          # Tailwind CSS PostCSS plugin
├── tailwind.config.js          # Present but Tailwind v4 uses CSS-based config
└── tsconfig.json
```

### Routing Layout

- `src/app/layout.tsx` is a minimal root layout that only sets metadata. It does not wrap children in providers.
- `src/app/[locale]/(main)/layout.tsx` is the real application layout. It sets:
  - HTML `lang` and `dir` attributes.
  - Google Fonts (`Cairo` for Arabic, `Outfit`/`Inter` for Latin).
  - `NextIntlClientProvider` for translations.
  - `BrandProvider` from `@/components/brand-provider`, which wraps `next-themes` `ThemeProvider` without remounting on brand changes.
  - `PageWrapper` which provides `CursorProvider`, `Sidebar`, and `Navbar`.
- `src/app/[locale]/pricing/*` and `src/app/[locale]/(legal)/*` have their own simple layouts and do **not** use the `(main)` layout.
- There are duplicate non-localized routes at `src/app/pricing/*` and `src/app/(legal)/*` that default to English.

---

## Internationalization (i18n)

### Supported Locales

- `en` — default locale.
- `ar` — Arabic (RTL).
- `id` — Indonesian.

### Translation Files

Each locale folder under `src/messages/` contains:

- `common.json` — UI labels, navigation, social links, months, contact text.
- `profile.json` — Skills, work experience, education translations.
- `portfolio.json` — Project titles and descriptions, keyed by content identifier.
- `404.json` — Not-found page strings.

### Important i18n Notes

- The `next-intl` plugin is configured in `next.config.mjs` pointing to `src/i18n/request.ts`.
- Navigation helpers (`Link`, `useRouter`, `usePathname`) are exported from `src/i18n/routing.ts`. Prefer these over the raw Next.js navigation imports.
- The middleware export lives in `src/proxy.ts`, but there is **no `src/middleware.ts`** file. Next.js does not automatically pick up `proxy.ts` as middleware, so locale redirects/redirections are not currently active at the middleware layer.
- mco/sam page content is hardcoded inside their section components as tri-lingual Markdown strings; the five newer service pages (Fractional CTO, AI Code Rescue, AI Development Supervision, Technical Co-founder, Legacy Software Modernization) instead use structured tri-lingual content objects in `src/lib/data/services/*.ts` rendered by the template components in `src/components/services/`. Legal page content is hardcoded English-only Markdown. None of these are sourced from `messages/*.json`.

---

## Styling & Theming

- Tailwind CSS v4 is configured through `src/styles/globals.css` using `@import "tailwindcss"` and `@theme inline`.
- The `tailwind.config.js` file exists but is legacy; Tailwind v4 uses CSS-based theme configuration here.
- **Brand colors:** The default "Premium" brand uses `#ff7700` (lightning orange) for `--primary` and `--ring` on a coal-black (`#0c0a08`) dark theme. A legacy cyan (`#00c4cc`) brand is available via the brand toggle and persisted in `localStorage`.
- Themes:
  - Premium brand: light theme (`:root`) is warm off-white, dark theme (`.dark`) is coal black; defaults to `dark`.
  - Legacy brand: light/dark cyan/bluish-black themes; defaults to `system`.
  - The active brand is exposed through `data-brand` on `<html>` (`default` | `legacy`).
- **Brand toggle:** A separate rounded pill next to the main Navbar pill shows the current mode icon (`Zap` for Premium, `Droplets` for Legacy) and the translated *target* mode label (`premiumMode` / `legacyMode` from `common.json`). On mobile the toggle is hidden from the Navbar and replaces the "OQ" logo in the collapsed Sidebar header.
- Fonts:
  - Latin scripts use `Outfit` for headings and `Inter` for body text.
  - Arabic uses `Cairo` and is applied when `locale === "ar"`.
- The body gets `dir={locale === "ar" ? "rtl" : "ltr"}` and `[dir="rtl"]` overrides the font family to Cairo.
- `src/styles/markdown.css` provides a brand-aware theme for the pricing and legal Markdown pages using the same CSS variables as the rest of the site. Color transitions are tuned to `0.3s ease-in-out` for smoother brand switches.
- `src/components/sections/BrandMarkdown.tsx` renders pricing/support Markdown and swaps legacy emojis (`🟢`, `🔵`, `🟣`, `✅`) for flat Lucide icons in Premium mode.
- The Hero section replaces the role/feature emojis (`🖥️`, `🏫`, `❤️‍🔥`, `🚀`, `🤩`, `✨`) with flat Lucide icons in Premium mode while keeping the waving-hand emoji in both modes.
- The Hero avatar wrapper uses a glass-effect border and performs a vertical coin-flip transition (rotateY) whenever the brand changes. Hovering the avatar triggers a diagonal glare sweep from bottom-left to top-right that reverses on hover-out.
- `components.json` references `src/app/globals.css`, but the actual file is `src/styles/globals.css`. Adding or updating shadcn components may need this path corrected.

---

## Build, Test & Development Commands

Use Yarn (or any npm-compatible runner) from the project root:

```bash
# Start the development server on http://localhost:3000
yarn dev

# Production build
yarn build

# Start the production server (requires a prior build)
yarn start

# Run ESLint
yarn lint
```

### Notes

- There is **no test command** and no test framework installed.
- There is **no type-check script**; TypeScript errors surface during `next build` or through the IDE.

---

## Code Style Guidelines

- **Language:** TypeScript with strict mode enabled.
- **Path alias:** `@/*` maps to `src/*`.
- **shadcn/ui aliases:**
  - `@/components/ui` for UI components.
  - `@/lib/utils` for utilities.
  - `@/components`, `@/lib`, `@/hooks` for general use.
- **Component files:** PascalCase (`Button.tsx`, `PageWrapper.tsx`).
- **Utility files:** kebab-case (`get-strict-context.tsx`).
- **Default exports** are used for pages; **named exports** are preferred for reusable components.
- **Client components:** add `"use client"` only when needed (state, effects, browser APIs, context consumers).
- **Class merging:** always use the `cn()` helper from `@/lib/utils` instead of string concatenation.
- **Imports order:** no strict enforced order; follow the existing pattern of React/Next first, then third-party, then internal aliases.

---

## Custom Cursor System

The project uses a custom global cursor provided by the `animate-ui` registry components.

- `CursorProvider` is mounted inside `PageWrapper`.
- `CursorTrigger` wraps interactive elements and changes the cursor style on hover.
- The `Button` component automatically wraps itself in `CursorTrigger` unless the `nativeCursor` prop is set to `true`.
- If you add new clickable components, consider wrapping them in `CursorTrigger` to keep the cursor UX consistent.
- There is an unused alternative `CursorTrail` component in `src/components/layout/CursorTrail.tsx`.

---

## Static Data

- `src/lib/data/profile.ts` — skills grouped into categories (`skillCategories`), field of interest (no proficiency levels), work experience timeline.
- `src/lib/data/portfolio.ts` — portfolio items with external Upwork-hosted image URLs.
- `src/lib/data/services/` — one content file per new service (`fractionalCto.ts`, `aiDevelopmentSupervision.ts`, `aiCodeRescue.ts`, `technicalCoFounder.ts`, `legacyModernization.ts`), each exporting a `L10n<T>` (en/ar/id) content object typed against the template interfaces in `types.ts`; `sharedCtaCopy.ts` holds the meeting small-print and post-payment steps shared by all five services; `contact.ts` holds the WhatsApp number/email and builds prefilled `wa.me` links.

---

## External Images

The following image hostnames are allow-listed in `next.config.mjs`:

- `avatars.githubusercontent.com`
- `lh3.googleusercontent.com`
- `*.top4top.io`
- `capacitorjs.com`
- `img.icons8.com`
- `www.upwork.com`

When adding a new external image source, update `next.config.mjs` under `images.remotePatterns`.

---

## Security Considerations

- No environment variables or secrets are committed to the repository.
- No API routes or server-side secrets are present.
- External images rely on the Next.js Image component and the configured `remotePatterns` allow-list.
- Markdown content is rendered with `react-markdown` + `remark-gfm`. User-supplied Markdown is not currently a feature, but if you introduce it, sanitize/escape content appropriately.
- The site is static-content oriented; there is no authentication or authorization layer.

---

## Important Gotchas

1. **Middleware is not wired.** `src/proxy.ts` exports `next-intl` middleware, but Next.js requires it to be at `src/middleware.ts`. Locale-based redirects are not currently active.
2. **Duplicate route trees.** Pricing and legal pages exist both under `/[locale]/` and at the root (`/pricing/*`, `/(legal)/*`). The root versions are English-only fallbacks.
3. **`components.json` CSS path mismatch.** It points to `src/app/globals.css`, but the real file is `src/styles/globals.css`. Keep this in mind when using `npx shadcn add`.
4. **Legal pages are English-only** even when accessed under `/ar/` or `/id/`.
5. **mco/sam content is hardcoded** inside their section components as tri-lingual Markdown strings; the five newer service pages use structured content objects in `src/lib/data/services/` instead (see i18n notes).
6. **`react-photo-view` CSS** is imported globally inside `Projects.tsx`.
7. **Brand toggle is rendered as a separate rounded pill beside the main `Navbar` pill.** Pricing and legal pages respect the persisted brand but do not expose the toggle themselves.
7. **`PointerEffectGuard`** is used to reset `body.style.pointerEvents` after Radix dialog/dropdown effects.
8. **`.backup_legacy/`** contains an older version of the site and is excluded from TypeScript compilation in `tsconfig.json`.
9. **No booking integration exists.** The "Book a Free 30-Minute Meeting" CTA is a prefilled WhatsApp link (`wa.me/917899359479`) built in `src/lib/data/services/contact.ts`, with a `mailto:` fallback. Never invent a booking URL.
10. **Sidebar service links open in a new tab** (`target="_blank"`, site-owner decision) and use the localized `Link` from `@/i18n/routing`, which auto-prefixes the active locale.
11. **Copy conventions (owner preferences):** no em dashes ("—") anywhere in copy; Arabic text uses the Arabic comma "،"; services are listed AI-first (AI Code Rescue, AI Development Supervision) in the sidebar, Services section, and the `/services` hub; the `/services` hub page is deliberately not linked from any navigation; cross-service references are in-context markdown links (`[label](/pricing/slug)`) rendered by `LinkedText`, never standalone bullet pointers.
12. **Arabic copy tone:** service Arabic is simple Saudi-lean business Arabic for startup founders, not formal MSA. Banned vocabulary and the full mapping live in `docs/arabic-vocab-plan.md`; read it before editing any `ar:` content. Established service names: إنقاذ الأكواد بالذكاء الاصطناعي (AI Code Rescue), الإشراف على تطوير الذكاء الاصطناعي (AI Development Supervision), المدير التقني الجزئي (Fractional CTO), الشريك التقني المؤسس (Technical Co-founder), تحديث الأنظمة القديمة (Legacy Software Modernization). The owner's name is displayed as "Eng. Obaid Qatan" (المهندس عبيد قطن).

---

## Useful References

- [Next.js App Router docs](https://nextjs.org/docs/app)
- [next-intl docs](https://next-intl-docs.vercel.app/)
- [Tailwind CSS v4 docs](https://tailwindcss.com/docs/v4-beta)
- [shadcn/ui docs](https://ui.shadcn.com/docs)
