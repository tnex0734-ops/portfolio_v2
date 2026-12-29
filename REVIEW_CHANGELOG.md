# Reviewer Change Log

Target: https://portfolio-v2-seven-rho-51.vercel.app/
Repository: tnex0734-ops/portfolio_v2
Branch: portfolio-review-fixes

## Implemented
- Replaced the custom CSS/terminal laptop graphic in the Tools section with a genuine Midnight MacBook Air hardware frame (`/macbook_air_midnight.png`) housing a minimal dark-mode screen (`taushik.space`, avatar, role, and interactive tool dock) in `src/components/ToolsSection.tsx`.
- Replaced monochrome/triangle glyphs in the Tools orbit and mobile grid with full-color authentic brand SVG logos from `public/icons/` (`figma.svg`, `gpt.svg`, `lovable-mark.svg`, `miro.svg`, `nextjs.svg`, `claude.svg`, `canva.svg`, `antigravity.svg`) rendered via `colorful` mode in `src/components/BrandIcon.tsx`.
- Replaced the animation-focused Tools description with a sentence about the actual design and product workflow.
- Reduced the Experience heading size on phones (`320px`/`390px`) so the full word fits with comfortable margins while retaining larger tablet/desktop sizing.
- Reduced the Achievement heading size on phones (`320px`/`390px`), added phone top clearance below the floating navbar, and compacted adjacent controls to prevent clipping or overflow.
- Added the Master Prompt and copy-ready BestPortfolio work-history reference.

## Already present in source
- The Experience data contains The Regiment, Acquiq, RamScript Private Limited, and UI/UX Hyderabad with roles and dates. No speculative work-history changes were made.

## Still pending
- PrepBlitz still uses a Lovable preview destination in src/lib/content.ts. Replace it only after the owner supplies the actual published public app URL.
- The external BestPortfolio profile is outside this repository and has not been edited.

## QA
- Verified `npm ci`, `npm run check`, and `npm run build` locally.
- Verified the real Midnight MacBook Air mockup, screen framing, dock icons, and all 8 full-color brand icons at `1280px` desktop and `390px` mobile, plus Experience and Achievement headings at `390px` and `320px` widths with zero clipping or horizontal overflow.
- GitHub Actions will run `npm ci`, `npm run check`, `npm run build`, and package the source/assets into a ZIP artifact.
- Do not merge/deploy until the PrepBlitz URL is supplied and verified.
