# Round 2 — Task B Report: ServiceCta duplication + FAQ accordion transition

## Scope

Only `src/components/services/` was modified (per concurrency constraint — another agent owns content files).

## B1 — After-payment section rendered once per page

**Problem:** `RetainerPage`, `ProjectPage`, and `PartnershipPage` each render `<ServiceCta>` twice (near the hero and at page end), and `ServiceCta` always rendered the "What happens after payment" block — so it appeared twice per page.

**Fix (`ServiceCta.tsx`):**
- Added optional prop `variant?: "full" | "compact"` (default `"full"` — fully backward-compatible).
- `"compact"` renders only the WhatsApp button (still wrapped in `CursorTrigger`), the mailto link, and the small-print paragraph.
- `"full"` renders everything, including the after-payment block.

**Template changes:** hero instance changed to `<ServiceCta cta={content.cta} locale={locale} variant="compact" />` in all three templates; the closing instance keeps the default `"full"`.

## B2 — Smooth FAQ accordion transition

**Approach chosen:** framer-motion `AnimatePresence` + `motion.div` with `height: 0 → auto` and `opacity` animation (0.25s easeInOut). Chosen over the CSS `grid-template-rows` technique because framer-motion is already the project's animation library and gives exit animations for free.

**Implementation:** the previously copy-pasted local `FaqItem` component was extracted into a new shared component `src/components/services/FaqItem.tsx`, used identically by all three templates — guaranteeing a single consistent idiom.

Key details:
- `AnimatePresence initial={false}` — closed items are not mounted at all, so there is **no layout shift or flash at hydration**; they start closed.
- The answer body is wrapped in `overflow-hidden motion.div`; the existing `border-t pt-3` styling on the `<p>` is preserved.
- Button semantics unchanged: `<button type="button" aria-expanded={isOpen}>`, and the `Plus`/`Minus` icon swap is preserved.
- The card wrapper classes were moved into `FaqItem.tsx` (duplicated `card` constant) and the local `Plus` import removed where unused (`Minus` is still used by `RetainerPage`/`PartnershipPage` for excluded-items lists).
- Exported from `src/components/services/index.ts`.

**Note on the barrel file:** `index.ts` previously re-exported a `FaqItem` *type* from `@/lib/data/services/types`. That name now collides with the new component export and broke the build (`index.ts:9:3 Ecmascript file had an error`). The type re-export was removed from the barrel; the type is still defined and exported from `src/lib/data/services/types.ts`, and its only consumer (`src/lib/seo/service-json-ld.tsx`) imports it directly from there, so nothing breaks. If consumers want the type from the barrel later they can add `FaqItem as FaqItemData`.

## Files changed

- `src/components/services/ServiceCta.tsx` — added `variant` prop.
- `src/components/services/FaqItem.tsx` — **new** shared accordion item with framer-motion transition.
- `src/components/services/RetainerPage.tsx` — removed local `FaqItem`, import shared one, hero CTA `variant="compact"`.
- `src/components/services/ProjectPage.tsx` — same.
- `src/components/services/PartnershipPage.tsx` — same.
- `src/components/services/index.ts` — export `FaqItem` component; drop colliding `FaqItem` type re-export.

## Verification

- `yarn lint` — passes.
- `yarn build` — passes (after the barrel collision fix).
- Dev-server smoke test (background task, stopped via TaskStop):
  - `/en/pricing/fractional-cto`: "What happens after payment" appears **exactly once** (`grep -oc` = 1); 6 FAQ buttons render with `aria-expanded="false"`.
  - `/en/pricing/ai-code-rescue`: heading appears **exactly once**; 7 FAQ buttons with `aria-expanded="false"`.
- Animation smoothness itself cannot be verified via curl — it was verified only by code inspection (0.25s height/opacity tween, `initial={false}` so no first-load flash).

## Concerns / follow-up

- The `FaqItem` type is no longer re-exported from the services barrel (see above); harmless today.
- Two `ServiceCta` instances still duplicate the buttons + small-print per page by design; only the after-payment block is now deduplicated, per the task spec.
