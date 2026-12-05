# Atlas: project context

Hand this file, plus PROMPT.md, to a new chat. Repo: https://github.com/Wonders0FFICIAL/atlas-site (the marketing site). Product details below come from a friend's short description. Anything not listed here is unknown, so ask before inventing it.

## What Atlas is
- Atlas is a product of **JR.** (https://jrofficial.org).
- **Atlas:** a message passing IPC (inter-process communication) API for shared memory. Processes on one machine exchange messages through memory they share.
- **atlas-web:** a backend web framework written in Rust. For understanding only: it is similar to hyper with tokio, or actix. Never name these on the site.

- **TASC:** the Timed Atlassian Security Controller, part of Atlas.
- **Contact email:** `hello@atlas.jrofficial.org`.

## Not yet known
- The real API (type names, function names, crate names). The code samples on the site are invented and labelled illustrative.
- Real performance numbers, supported platforms, licence, release status, docs link, GitHub link for the library itself.
- What TASC does. Only its name is known.
- Legal entity name and governing law for the Terms of Use and Privacy Policy.

## The site
- Next.js 15 App Router, React 19, TypeScript, Tailwind 3.4, framer-motion, canvas animations. Static export.
- Dark style with a blue accent `#4D8DFF`, mint and red for diffs. Geist and JetBrains Mono, self-hosted.
- Sections: navbar, hero with cycling word and tabbed code windows, ticker, platform pillars, message path comparison, canvas ribbons, three deep dives, ring buffer demo, accordion with node-sphere canvas, TASC, use cases, FAQ, contact band, footer with dotted ATLAS wordmark. The hero has a canvas visual on the right, the navbar name tucks into the logo on scroll, and `app/not-found.tsx` is the 404 page.
- Legal pages: `app/privacy` and `app/terms`. Update them if analytics, cookies or a signup backend are added.
- Content lives in the components and `lib/site.ts`. Code mocks are in `components/mock/Windows.tsx`.
- Deploy: import the repo in Vercel, add the domain under Settings, Domains.

## Rules
- No reveal-on-scroll animations.
- Logo: blue circle with an A and a memory block (`components/Logo.tsx`, `app/icon.svg`).
- No comments in code.
- Do not invent benchmarks, customers, logos, quotes or features. Mark mock UIs as illustrative.
- Push to main only when told to. Use branches otherwise.
