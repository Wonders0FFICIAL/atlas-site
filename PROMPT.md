# Design prompt: dark developer-tool landing page

Reusable brief for rebuilding this style for any product. Replace the content slots, keep the structure and motion. For what the product is, read CONTEXT.md.

## Stack
Next.js App Router, React, TypeScript, Tailwind CSS, framer-motion, HTML5 canvas for the animated sections. Fonts: Geist (600 for tight, -0.03em display headlines, 400 for body) and JetBrains Mono (kickers, numbered tabs, code diffs, badges). Self-host the fonts with next/font/local.

## Tokens
- Canvas `#0A0A0C`, panels `#121215` with 1px `rgba(255,255,255,0.08)` borders
- Text `#FAFAFA`, muted `#8E8E98`
- Accent (CTAs, active states): Atlas uses blue `#4D8DFF`. Swap for any brand colour. In code it is the `accent` token in `tailwind.config.ts`; the canvases hold the same colour as RGB (`77,141,255`), so change both
- Diff colours: mint `#25E2A8` for additions, red `#FF4D4D` for removals
- Canvas ribbons run accent, cyan, mint, red

## Sections
1. Floating navbar: transparent at the top, a glass pill after scrolling, links with a sliding hover pill and active-section marker, an accent CTA, and a menu button on phones. The name tucks into the logo on scroll.
2. Hero: mono kicker, two-line headline whose last word cycles every 3s with a mint/red block character scramble. Below it an app window with numbered tabs 01 to 05 that autoplay with a progress bar, switch with a framer-motion shared `layoutId` underline, pause on hover, and show illustrative mock UIs.
3. Pillars grid with hairline borders, a tile strip and a statement card. Never invent customers, logos, quotes or metrics.
4. Canvas section: 28 bezier ribbons over a faint grid, chaotic on the left and converging into one line on the right, bending near the pointer, with copy on the right.
5. Three alternating deep dives: mono kicker, headline, dark mock window on one side, four-item list on the other.
6. Accordion with five items and an orange (accent) progress bar on the left, and an orbiting node-graph sphere on the right: about 500 dots on a Fibonacci sphere, glowing orbit arcs, proximity lines, floating pill badges that change with the active item.
7. Footer: logo and icons row, five link columns with accent headings, full-width halftone dotted wordmark fading toward the bottom (sampled from text coverage on a grid), boxed newsletter bar, legal row.

## Performance and accessibility
- One `useCanvasLoop` hook: devicePixelRatio capped at 2, ResizeObserver, IntersectionObserver pauses offscreen canvases, pointer tracking.
- `prefers-reduced-motion`: render one still frame, no scramble, no autoplay motion.
- Labelled tabs and accordion buttons, `aria-label` on the scramble word.
- Keep every mock UI labelled as illustrative.

## Rules we followed
- No comments in code.
- All copy lives in components as plain arrays, easy to replace.
- Static export (`output: "export"`), no server needed.

## Code mock windows
Hero tabs and deep dives show small illustrative code windows (`components/mock/Windows.tsx`): a tiny tokenizer colours keywords in the accent, strings in mint, types in sky blue and comments in muted grey. Every window carries a note that the API is illustrative until the real one is known.

## Lessons from building it
- Keep the headline to two lines at 7xl, with the cycling word last, or it wraps badly.
- The footer wordmark is sampled from text coverage, so fit its font size to the canvas width.
- Check the page at phone width, and with reduced motion on.
- Stop layout jumps: size the cycling word to its longest option and stack tab panels in one grid cell.
