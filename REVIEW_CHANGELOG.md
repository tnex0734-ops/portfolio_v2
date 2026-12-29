# Reviewer Change Log

Target: https://portfolio-v2-seven-rho-51.vercel.app/
Repository: tnex0734-ops/portfolio_v2
Branch: portfolio-review-fixes

## Implemented
- Replaced the PrepBlitz Lovable preview URL in `src/lib/content.ts` with the verified published public URL (`https://prepblitz.lovable.app`, confirmed matching project ID `c1e34932-22ce-4676-86af-7f1ab15467b7`).
- Replaced the custom CSS/terminal laptop graphic in the Tools section with a genuine Midnight MacBook Air hardware frame (`/macbook_air_midnight.png`) housing a minimal dark-mode screen (`taushik.space`, avatar, role, and interactive tool dock) in `src/components/ToolsSection.tsx`.
- Replaced monochrome/triangle glyphs in the Tools orbit and mobile grid with full-color authentic brand SVG logos from `public/icons/` (`figma.svg`, `gpt.svg`, `lovable-mark.svg`, `miro.svg`, `nextjs.svg`, `claude.svg`, `canva.svg`, `antigravity.svg`) rendered via `colorful` mode in `src/components/BrandIcon.tsx`.
- Replaced the animation-focused Tools description with `"I use these tools to research ideas, map user journeys, prototype interfaces, and bring digital products from concept to launch."`
- Reduced the Experience heading size on phones (`320px`/`390px`) so the full word fits with comfortable margins while retaining larger tablet/desktop sizing.
- Reduced the Achievement heading size on phones (`320px`/`390px`), added phone top clearance below the floating navbar, and compacted adjacent controls to prevent clipping or overflow.
- Added copy-ready BestPortfolio work-history reference (`BESTPORTFOLIO_WORK_HISTORY.md`).

## Already present in source
- The Experience data contains The Regiment, Acquiq, RamScript Private Limited, and UI/UX Hyderabad with roles and dates.

## External note
- The external BestPortfolio profile is outside this repository and is not edited from code; copy-ready entries are in `BESTPORTFOLIO_WORK_HISTORY.md`.

## QA
- Verified `npm run check` and `npm run build` locally.
- Verified PrepBlitz Launch App destination (`https://prepblitz.lovable.app`) renders public PrepBlitz app cleanly (`HTTP 200`).
- Verified all 8 full-color brand icons and updated workflow copy in `#tools` at `1440px` desktop and `390px` mobile.
- Verified `Experience` and `Achievement` headings fit cleanly at `390px` and `320px` widths with zero clipping or horizontal overflow.
