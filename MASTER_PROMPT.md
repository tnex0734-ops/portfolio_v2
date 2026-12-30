# Master Prompt — Taushik Portfolio Review Fixes

You are working in the existing portfolio repository. Implement the reviewer feedback with minimal, targeted changes only.

## Correct project
- Live target: https://portfolio-v2-seven-rho-51.vercel.app/
- Source repository: https://github.com/tnex0734-ops/portfolio_v2
- Default branch: main
- Working branch: portfolio-review-fixes
- Stack: Next.js, React, TypeScript, Tailwind CSS, Framer Motion, simple-icons.
- The source of truth is this repository and its current UI. Do not substitute another Taushik portfolio repository or copy another portfolio's layout.

## Design system — preserve it
The portfolio uses an editorial, playful brutalist direction: pale paper/pink backgrounds, deep ink, vivid red accents, bold display typography, playful hand-drawn elements, 3D illustrations, an orbiting laptop workstation, and motion-led interactions.

Keep the existing composition and identity. Do not redesign, rebrand, change the palette, replace fonts, remove illustrations, rebuild sections, change page order, or introduce a new component library. Make only the small corrections requested below. Reuse the existing BrandIcon component and assets wherever possible.

## Required review changes

### 01 — PrepBlitz launch destination
Current source file: src/lib/content.ts, project id: prepblitz.

The source still points to the Lovable preview URL:
https://id-preview--c1e34932-22ce-4676-86af-7f1ab15467b7.lovable.app

Replace this only with the real public, published PrepBlitz URL provided by the owner:
[INSERT VERIFIED PUBLISHED PREPBLITZ URL]

Do not guess the slug, invent a Vercel URL, or use a builder preview/login URL. Verify that the destination opens the actual public app without requiring visitors to log in to Lovable. Keep the existing PrepBlitz project card, screenshot, description, layout, and CTA style.

### 02 — Individual brand logos in the tools orbit
Current files:
- src/components/ToolsSection.tsx
- src/components/BrandIcon.tsx
- public/icons/

The eight tool orbit cards must show their own recognizable brand marks: Figma, GPT, Lovable, Miro, Next.js, Claude, Canva, and Antigravity. Use the brand-specific mappings in BrandIcon, with the correct canonical icon names rather than the all-caps display labels. The same marks must appear in desktop orbit cards and mobile tool cards. Do not use one generic triangle/delta glyph for every item.

Use the existing palette/tints and pill/card treatment. The existing tool positions, text labels, descriptions, laptop artwork, hover motion, and responsive structure should remain unchanged.

### 03 — Smaller mobile Experience and Achievement headings
Current files:
- src/components/ExperienceBooksSection.tsx
- src/components/AchievementsSection.tsx

Make only the phone-size heading styles smaller so the complete words fit with comfortable side margins at 390px and 320px viewport widths. Keep the larger tablet/desktop sizes as they are. The Achievement header has adjacent controls; preserve their function and keep the row from clipping or overflowing on narrow screens. Do not globally shrink all headings.

### 04 — Replace tools animation description
Current file: src/components/ToolsSection.tsx.

Use this sentence under the tools heading:
“I use these tools to research ideas, map user journeys, prototype interfaces, and bring digital products from concept to launch.”

It must describe how the tools are used, not describe the orbit, animation, workstation, or visual effect. Keep the existing typography, colour, alignment, and spacing language.

### 05 — BestPortfolio work history
The portfolio's source data already contains all four experience entries in src/lib/content.ts. Use BESTPORTFOLIO_WORK_HISTORY.md as the source for manually entering these same employer, role, and date values into the external BestPortfolio profile:
- The Regiment — UI/UX Design Intern — Jun 2026 to Sep 2026
- Acquiq — User Experience Designer — May 2026 to Jul 2026
- RamScript Private Limited — UI/UX Intern — Jan 2026 to Feb 2026
- UI/UX Hyderabad — Core Member — May 2026 to Present

The external profile is not part of this repository. Do not claim it has been changed unless it has actually been updated by an authenticated workflow. Keep these values consistent with the site's Experience section.

## Quality checks before merge/deploy
1. Run npm ci, npm run check, and npm run build.
2. Verify the eight tools show distinct brand logos at desktop and mobile sizes.
3. Test the Experience and Achievement headings at 390px and 320px widths; confirm no clipped letters, awkward wrapping, or horizontal overflow.
4. Verify PrepBlitz uses the real published URL and opens the public app.
5. Confirm all four experience records remain unchanged and use BESTPORTFOLIO_WORK_HISTORY.md for the external profile.
6. Review the diff: no unrelated design changes, layout changes, palette changes, illustration replacements, or animation rewrites.
7. Keep all project assets in the source ZIP; exclude only generated dependencies/build output such as node_modules, .next, .vercel, and .git.

## Current implementation on this branch
- ToolsSection now uses BrandIcon for each of the eight distinct orbit tools on both desktop and mobile, with canonical brand names and their existing accent colours.
- Lovable has a compact mark asset at public/icons/lovable-mark.svg for small icon containers.
- The animation-focused tools sentence has been replaced by the usage-focused copy.
- Experience and Achievement headings have smaller phone-size typography; Achievement controls are also compacted/wrapped to prevent clipping.
- BESTPORTFOLIO_WORK_HISTORY.md provides copy-ready experience records.
- REVIEW_CHANGELOG.md documents what is complete and what remains blocked.
- A GitHub Actions workflow checks the project and exports a source ZIP including all static assets.

Do not merge or deploy while PrepBlitz still points to the Lovable preview URL. First obtain the real published PrepBlitz link, replace and verify it, then run the checks and submit for final review.
