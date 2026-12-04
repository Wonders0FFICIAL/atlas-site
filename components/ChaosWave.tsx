"use client";

import { useCanvasLoop } from "@/lib/canvas";
import Reveal from "./Reveal";
import { links } from "@/lib/site";

const COUNT = 28;
const STOPS: [number, number, number][] = [
  [77, 141, 255],
  [56, 189, 248],
  [37, 226, 168],
  [255, 77, 77],
];

function colorAt(u: number, a: number) {
  const f = u * (STOPS.length - 1);
  const i = Math.min(Math.floor(f), STOPS.length - 2);
  const k = f - i;
  const c = STOPS[i].map((v, j) => Math.round(v + (STOPS[i + 1][j] - v) * k));
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

export default function ChaosWave() {
  const ref = useCanvasLoop((ctx, w, h, t, p) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
      ctx.stroke();
    }

    const sec = t / 1000;
    const steps = 80;
    const cy = h / 2;
    for (let r = 0; r < COUNT; r++) {
      const u = r / (COUNT - 1);
      const phase = r * 0.7;
      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const x = (s / steps) * w;
        const k = s / steps;
        const order = Math.pow(k, 1.6);
        const chaos = (1 - order) * h * 0.38;
        const wob =
          Math.sin(k * 7 + phase + sec * 0.6) * chaos +
          Math.sin(k * 3.1 + phase * 1.7 - sec * 0.4) * chaos * 0.6;
        let y = cy + wob + (u - 0.5) * 14 * order;
        if (p.on) {
          const dx = x - p.x;
          const dy = y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 140) y += (dy / (d || 1)) * (1 - d / 140) * 26;
        }
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = colorAt(u, 0.55);
      ctx.stroke();
    }
  });

  return (
    <section id="chaos" className="section py-24">
      <div className="grid overflow-hidden rounded-xl border border-hair bg-panel lg:grid-cols-[1.3fr_1fr]">
        <div className="relative min-h-[320px] border-b border-hair lg:border-b-0 lg:border-r">
          <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        </div>
        <Reveal className="flex flex-col justify-center p-8 sm:p-12">
          <p className="kicker text-accent">[ From tangled to direct ]</p>
          <h2 className="display mt-4 text-3xl font-semibold sm:text-4xl">
            Sockets and glue code are noise. Atlas gives you one clear line.
          </h2>
          <p className="mt-5 text-muted">
            Services on one machine often talk through layers of serialisation and network calls. Atlas lets them share memory and pass messages directly, and atlas-web puts them on the web.
          </p>
          <a href={links.how} className="btn-pill mt-8 self-start">See how it works</a>
        </Reveal>
      </div>
    </section>
  );
}
