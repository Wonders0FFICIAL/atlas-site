"use client";

import { useCanvasLoop } from "@/lib/canvas";
import Logo from "./Logo";
import { links } from "@/lib/site";

const COLS = [
  { h: "Platform", items: [["Projects", "#platform"], ["Services", "#platform"], ["Reviews", "#platform"], ["Pipelines", "#platform"]] },
  { h: "Security", items: [["TASC", "#tasc"], ["Timed access", "#tasc"], ["Audit trail", "#tasc"]] },
  { h: "Explore", items: [["How it works", "#how"], ["Platform", "#platform"]] },
  { h: "Company", items: [["About", "#top"], ["Contact", "#contact"]] },
  { h: "Contact", items: [["hello@atlas.example", links.mail]] },
];

function Icon({ d, label, href }: { d: string; label: string; href: string }) {
  return (
    <a href={href} aria-label={label} className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:text-ink">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
    </a>
  );
}

function Wordmark() {
  const ref = useCanvasLoop(
    (ctx, w, h, t, p) => {
      ctx.clearRect(0, 0, w, h);
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d");
      if (!o) return;
      o.fillStyle = "#fff";
      o.textAlign = "center";
      o.textBaseline = "alphabetic";
      let size = h * 1.2;
      o.font = `700 ${size}px Geist, system-ui, sans-serif`;
      const m = o.measureText("ATLAS");
      size = Math.min(size * ((w * 0.98) / m.width), h * 1.25);
      o.font = `700 ${size}px Geist, system-ui, sans-serif`;
      o.fillText("ATLAS", w / 2, h * 0.92);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = Math.max(5, Math.round(w / 190));
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const a = data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3];
          if (a < 128) continue;
          const fade = 1 - y / h;
          const d = p.on ? Math.hypot(x - p.x, y - p.y) : 999;
          const lift = d < 90 ? 1 - d / 90 : 0;
          ctx.fillStyle = lift > 0 ? `rgba(255,255,255,${0.6 + lift * 0.4})` : `rgba(77,141,255,${0.06 + fade * fade * 0.7})`;
          ctx.beginPath();
          ctx.arc(x, y, gap * (0.2 + lift * 0.15), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    { still: true }
  );
  return <canvas ref={ref} className="h-full w-full" aria-hidden="true" />;
}

export default function Footer() {
  return (
    <footer className="border-t border-hair">
      <div className="section pt-14">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-semibold tracking-display" aria-label="Atlas home">
            <Logo size={28} />
          </a>
          <div className="flex items-center gap-1">
            <Icon label="Email" href={links.mail} d="M2 5h20v14H2V5Zm2.4 2L12 12.6 19.6 7H4.4ZM20 8.9l-8 5.7-8-5.7V17h16V8.9Z" />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="text-sm font-semibold text-accent">{c.h}</p>
              <ul className="mt-5 space-y-3.5 text-sm">
                {c.items.map(([l, href]) => (
                  <li key={l}>
                    <a href={href} className="text-ink/85 transition-colors hover:text-ink">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 h-44 sm:h-64 lg:h-80">
        <Wordmark />
      </div>

      <div className="section">
        <form
          action={links.mail}
          method="post"
          encType="text/plain"
          className="grid items-center gap-5 rounded-lg border border-hair bg-panel/50 p-5 lg:grid-cols-[auto_1fr_1.2fr] lg:gap-8 lg:px-8"
        >
          <p className="text-sm font-semibold text-accent">Sign up for our newsletter</p>
          <div className="flex gap-3">
            <label htmlFor="nl" className="sr-only">Email</label>
            <input
              id="nl"
              name="email"
              type="email"
              required
              placeholder="youremail@domain.com"
              className="min-w-0 flex-1 rounded-md border border-hair bg-obsidian px-4 py-2.5 text-sm outline-none placeholder:text-muted focus:border-accent"
            />
            <button type="submit" className="rounded-md border border-hair bg-white/[0.04] px-5 text-sm font-semibold transition-colors hover:bg-white/10">
              Subscribe
            </button>
          </div>
          <p className="text-[11px] leading-relaxed text-muted">
            Signing up opens an email to the Atlas team. We only use your address for occasional product updates.
          </p>
        </form>

        <div className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex gap-6 text-ink/85" aria-label="Legal">
            <a href="#top" className="hover:text-ink">About</a>
            <a href={links.mail} className="hover:text-ink">Contact</a>
          </nav>
          <p>Atlas © 2026</p>
        </div>
      </div>
    </footer>
  );
}
