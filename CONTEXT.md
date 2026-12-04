# Atlas: project context

Hand this file, plus PROMPT.md, to a new chat. Repo: https://github.com/Wonders0FFICIAL/atlas-site (the marketing site). Product details below come from a friend's short description. Anything not listed here is unknown, so ask before inventing it.

## What Atlas is
- **Atlas:** a message passing IPC (inter-process communication) API for shared memory. Processes on one machine exchange messages through memory they share.
- **atlas-web:** a backend web framework written in Rust, in the same family as hyper with tokio, or actix.

## Not yet known
- The real API (type names, function names, crate names). The code samples on the site are invented and labelled illustrative.
- Real performance numbers, supported platforms, licence, release status, docs link, GitHub link for the library itself.
- The contact email. `hello@atlas.example` is a placeholder.
- A real logo from the team. The current icon (rounded square, memory block with a node each side) is a stand-in.
- TASC (Timed Atlassian Security Controller) was mentioned earlier as a friend's separate project. It is not part of the current site.

## The site
- Next.js 15 App Router, React 19, TypeScript, Tailwind 3.4, framer-motion, canvas animations. Static export.
- Dark style with a blue accent `#4D8DFF`, mint and red for diffs. Geist and JetBrains Mono, self-hosted.
- Sections: navbar, hero with cycling word and tabbed code windows, platform pillars, canvas ribbons, three deep dives, accordion with node-sphere canvas, contact band, footer with dotted ATLAS wordmark.
- Content lives in the components and `lib/site.ts`. Code mocks are in `components/mock/Windows.tsx`.
- Deploy: import the repo in Vercel, add the domain under Settings, Domains.

## Rules
- No comments in code.
- Do not invent benchmarks, customers, logos, quotes or features. Mark mock UIs as illustrative.
- Push to main only when told to. Use branches otherwise.
