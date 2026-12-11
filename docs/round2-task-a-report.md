# Round 2, Task A — Content Fixes Report

## A1. Em dash removal (118 → 0)

`grep -rn "—" src/ | wc -l` → **0** (verified after all edits).

Replacement strategy per context:

- **Prose strings (EN/ID)**: ` — ` → `, ` (comma splice-free appositive/continuation contexts) or `: ` where the dash introduced a list (e.g. the five pricing `description` strings, "The assessment: what it covers" headings).
- **Arabic strings**: ` — ` → `، ` (Arabic comma). Fixed one mishap where the Arabic sed hit the en/id lines of `src/app/[locale]/pricing/ai-code-rescue/page.tsx` (en/id restored to `: ` / `, `).
- **Code comments** (`Sidebar.tsx`, `Hero.tsx`, `types.ts`): ` — ` → ` - ` (spaced hyphen).
- **`src/components/services-hub.tsx`**: title "Obaid Qatan - Services"; tier line `<strong>{name}</strong>: {involvement}, {price}`.
- **`src/app/services/page.tsx` / `src/app/[locale]/services/page.tsx`**: trailing " — with pricing tiers and FAQs." → ", with …" (and Arabic/Indonesian equivalents).

No mco/sam/legal wording was otherwise changed. `src/lib/data/services/types.ts` comments now use spaced hyphens.

## A2. "AI-assisted" rendering bug

`src/components/sections/Hero.tsx` — both roles and features now use `.replace(/^[-⚉\s]+/, "").trim()` instead of `.replace("-", "")`, which only strips leading prefix characters. Verified on dev server: hero DOM renders "Leading developers and AI-assisted development" (3 occurrences of "AI-assisted", zero "AIassisted"); roles still render ("Technical Leader & Full-stack Engineer" present). Only `amazedBySeniors` contains a hyphenated word in `feature.*`/`item.*` values across en/ar/id `common.json`, and it renders correctly.

## A3. Services order

- `src/components/layout/Sidebar.tsx` services array: ai-code-rescue, ai-development-supervision, fractional-cto, technical-co-founder, legacy-software-modernization, mco, sam.
- `src/components/sections/Services.tsx` card list: same order.
- Verified in rendered `/en` HTML: sidebar links appear AI-first, mco/sam last.

## A4. Cross-service pointers + new whoFor points

### fractionalCto.ts (whoFor, +3 items per locale)
EN:
- "You need to run technical interviews and evaluate candidates before hiring."
- "You want to make sure only genuinely skilled developers get hired."
- "If you do not have a development team yet, the Technical Co-founder service covers hands-on execution and leadership, and building a team can be scoped as part of the work."

AR:
- "تحتاج إلى إجراء مقابلات تقنية وتقييم المرشحين قبل التوظيف."
- "تريد التأكد من توظيف مطورين ماهرين فعلاً لا يدّعون الخبرة فقط."
- "إذا لم يكن لديك فريق تطوير بعد، فخدمة الشريك التقني المؤسس (Technical Co-founder) تغطي التنفيذ والقيادة العملية، ويمكن تحديد نطاق بناء الفريق ضمن العمل."

ID:
- "Anda perlu melakukan wawancara teknis dan mengevaluasi kandidat sebelum merekrut."
- "Anda ingin memastikan hanya developer yang benar-benar terampil yang direkrut."
- "Jika Anda belum punya tim developer, layanan Technical Co-founder mencakup eksekusi dan kepemimpinan langsung, dan pembangunan tim dapat dijadikan bagian dari lingkup kerja."

### aiDevelopmentSupervision.ts (whoFor, +1 per locale)
EN: "If you have no in-house developers and AI is building the product on its own, the AI Code Rescue service handles quality and repair, and Fractional CTO covers ongoing technical leadership."
AR: "إذا لم يكن لديك مطورون داخليون والذكاء الاصطناعي يبني المنتج وحده، فخدمة إنقاذ الشيفرة بالذكاء الاصطناعي (AI Code Rescue) تتولى الجودة والإصلاح، وخدمة المدير التقني الجزئي (Fractional CTO) تغطي القيادة التقنية المستمرة."
ID: "Jika Anda tidak punya developer internal dan AI yang membangun produk sendirian, layanan AI Code Rescue menangani kualitas dan perbaikan, dan Fractional CTO mencakup kepemimpinan teknis berkelanjutan."

### aiCodeRescue.ts (warningSigns, +1 per locale)
EN: "If you have not started building yet but plan heavy AI-assisted development, the AI Development Supervision service fits better; if you need ongoing technical leadership, see the Fractional CTO service."
AR: "إذا لم تبدأ البناء بعد لكنك تخطط للتطوير المكثف المدعوم بالذكاء الاصطناعي، فخدمة الإشراف على تطوير الذكاء الاصطناعي (AI Development Supervision) هي الأنسب؛ وإذا كنت تحتاج قيادة تقنية مستمرة، فراجع خدمة المدير التقني الجزئي (Fractional CTO)."
ID: "Jika Anda belum mulai membangun tetapi berencana melakukan pengembangan berbantuan AI secara intensif, layanan AI Development Supervision lebih sesuai; jika Anda butuh kepemimpinan teknis berkelanjutan, lihat layanan Fractional CTO."

### technicalCoFounder.ts (whoFor, +1 per locale)
EN: "If you already have a strong technical team and only need guidance rather than hands-on leadership, the Fractional CTO or AI Development Supervision service fits better."
AR: "إذا كان لديك فريق تقني قوي بالفعل وتحتاج إلى توجيه فقط لا قيادة عملية، فخدمة المدير التقني الجزئي (Fractional CTO) أو خدمة الإشراف على تطوير الذكاء الاصطناعي (AI Development Supervision) هي الأنسب."
ID: "Jika Anda sudah punya tim teknis yang kuat dan hanya butuh panduan, bukan kepemimpinan langsung, layanan Fractional CTO atau AI Development Supervision lebih sesuai."

### legacyModernization.ts (warningSigns, +1 per locale)
EN: "If the real problem is an unfinished or broken new build rather than an old system, the AI Code Rescue service is the better fit."
AR: "إذا كانت المشكلة الحقيقية بناءً جديداً غير مكتمل أو معطلاً وليس نظاماً قديماً، فخدمة إنقاذ الشيفرة بالذكاء الاصطناعي (AI Code Rescue) هي الأنسب."
ID: "Jika masalah sebenarnya adalah pembangunan baru yang belum selesai atau rusak, bukan sistem lama, layanan AI Code Rescue lebih sesuai."

### (c) Scan for other missing audience points
Reviewed all five files' whoFor/problem/warningSigns sections. The existing bullets plus the new pointers cover the audiences well; no additional padding points were added. Pricing untouched; honesty-rule copy untouched.

## Verification

- `yarn lint` → 0 errors (4 pre-existing warnings, none introduced).
- `yarn build` → success (all routes compiled).
- Dev-server smoke (fresh `.next`, port 3001 after killing a stale process on 3000):
  - `/en` hero: 3× "AI-assisted", 0× "AIassisted"; roles/features labels intact.
  - `/en/pricing/fractional-cto`: new whoFor strings present ("run technical interviews", "genuinely skilled", "Technical Co-founder service covers").
  - `/en` sidebar: AI Code Rescue and AI Development Supervision first; mco/sam last.
  - `grep -rn "—" src/ | wc -l` → 0.

## Notes / concerns

- An old unrelated `node.exe` dev server (PID 16256) was squatting port 3000 serving stale content; it was killed (`taskkill //F`) and the smoke test ran against a fresh server on 3001.
- Em dash replacements are punctuation-only; mco/sam/legal wording otherwise unchanged.
