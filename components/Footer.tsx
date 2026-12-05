"use client";

import { useCanvasLoop } from "@/lib/canvas";
import JrBadge from "./JrBadge";
import Logo from "./Logo";
import Newsletter from "./Newsletter";
import { links } from "@/lib/site";

const PHONE_HIDDEN = ["/#path", "/#uses"];

const COLS = [
  { h: "Atlas", items: [["Message passing", links.platform], ["Shared memory", "/#path"], ["Ring demo", "/#ring"]] },
  { h: "atlas-web", items: [["Web framework", links.web], ["How it works", links.how]] },
  { h: "Security", items: [["TASC", links.tasc]] },
  { h: "Explore", items: [["Use cases", "/#uses"], ["FAQ", links.faq]] },
  { h: "Legal", items: [["Terms of Use", links.terms], ["Privacy Policy", links.privacy]] },
];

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
      const family = getComputedStyle(document.body).fontFamily;
      let size = h * 1.2;
      o.font = `700 ${size}px ${family}`;
      const m = o.measureText("ATLAS");
      size = Math.min(size * ((w * 0.98) / m.width), h * 1.25);
      o.font = `700 ${size}px ${family}`;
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a href={links.home} className="flex items-center gap-2.5 text-lg font-semibold tracking-display" aria-label="Atlas home">
            <Logo size={30} />
            <span>Atlas</span>
          </a>
          <JrBadge />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="text-sm font-semibold text-accent">{c.h}</p>
              <ul className="mt-5 space-y-3.5 text-sm">
                {c.items.map(([l, href]) => (
                  <li key={l} className={PHONE_HIDDEN.includes(href) ? "max-sm:hidden" : undefined}>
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
        <Newsletter />

        <div className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex gap-6 text-ink/85" aria-label="Legal">
            <a href={links.terms} className="hover:text-ink">Terms of Use</a>
            <a href={links.privacy} className="hover:text-ink">Privacy Policy</a>
            <a href={links.mail} className="hover:text-ink">Contact</a>
          </nav>
          <p>Atlas © 2026 JR.</p>
        </div>
      </div>
    </footer>
  );
}
