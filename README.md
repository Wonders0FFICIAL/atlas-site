# Atlas site

## Newsletter

Paste the beehiiv embed code between the backticks of `BEEHIIV_EMBED` in `lib/site.ts`. While it is empty, the form opens an email draft instead.

Marketing site for Atlas, built with Next.js, Tailwind and framer-motion.

```
npm install
npm run dev
npm run build
```

`npm run build` writes a static site to `out/`. Deploy it to Vercel, Netlify or any static host.

The site describes Atlas (a message passing IPC API for shared memory) and atlas-web (a Rust web framework). The code samples are illustrative. Replace them with the real API, when ready. The contact email is set in `lib/site.ts`. Copy lives in the components (`Hero`, `Trust`, `DeepDives`, `HowItWorks`, `Footer`, `Contact`, `mock/Windows`) and `lib/site.ts`. Colours are in `tailwind.config.ts`. The design brief is in `PROMPT.md`.
