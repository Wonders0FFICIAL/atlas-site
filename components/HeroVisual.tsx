"use client";

import { useCanvasLoop } from "@/lib/canvas";

const SLOTS = 16;
const NODES = [
  { label: "process A", x: 0.2, y: 0.14, out: true },
  { label: "process B", x: 0.8, y: 0.2, out: false },
  { label: "atlas-web", x: 0.22, y: 0.87, out: true },
  { label: "worker", x: 0.78, y: 0.83, out: false },
];

export default function HeroVisual() {
  const ref = useCanvasLoop((ctx, w, h, t, p) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2 + (p.on ? (p.x - w / 2) * 0.03 : 0);
    const cy = h / 2 + (p.on ? (p.y - h / 2) * 0.03 : 0);
    const R = Math.min(w, h) * 0.24;
    const family = getComputedStyle(ctx.canvas).fontFamily;

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.2);
    glow.addColorStop(0, "rgba(77,141,255,0.20)");
    glow.addColorStop(1, "rgba(77,141,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    NODES.forEach((n, i) => {
      const nx = n.x * w;
      const ny = n.y * h + Math.sin(t * 0.9 + i * 1.7) * 4;
      const a = Math.atan2(ny - cy, nx - cx);
      const ex = cx + Math.cos(a) * R * 1.18;
      const ey = cy + Math.sin(a) * R * 1.18;
      const mx = (nx + ex) / 2;
      const color = n.out ? "37,226,168" : "77,141,255";

      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.bezierCurveTo(mx, ny, mx, ey, ex, ey);
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      for (let k = 0; k < 3; k++) {
        let u = (t * 0.32 + k / 3 + i * 0.13) % 1;
        if (!n.out) u = 1 - u;
        const v = 1 - u;
        const x = v * v * v * nx + 3 * v * v * u * mx + 3 * v * u * u * mx + u * u * u * ex;
        const y = v * v * v * ny + 3 * v * v * u * ny + 3 * v * u * u * ey + u * u * u * ey;
        ctx.fillStyle = `rgba(${color},0.95)`;
        ctx.shadowColor = `rgba(${color},0.9)`;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      ctx.font = `11px ${family}`;
      const tw = ctx.measureText(n.label).width + 30;
      const bx = Math.min(Math.max(nx - tw / 2, 1), w - tw - 1);
      ctx.fillStyle = "#121215";
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.beginPath();
      ctx.roundRect(bx, ny - 15, tw, 30, 15);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = `rgb(${color})`;
      ctx.beginPath();
      ctx.arc(bx + 13, ny, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FAFAFA";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(n.label, bx + 21, ny);
    });

    const head = (t * 4) % SLOTS;
    for (let i = 0; i < SLOTS; i++) {
      const from = (i / SLOTS) * Math.PI * 2 - Math.PI / 2 + 0.035;
      const to = ((i + 1) / SLOTS) * Math.PI * 2 - Math.PI / 2 - 0.035;
      const age = (head - i + SLOTS) % SLOTS;
      const lit = age < 6 ? 1 - age / 6 : 0;
      ctx.beginPath();
      ctx.arc(cx, cy, R, from, to);
      ctx.arc(cx, cy, R * 0.72, to, from, true);
      ctx.closePath();
      ctx.fillStyle = lit ? `rgba(77,141,255,${0.15 + lit * 0.75})` : "rgba(255,255,255,0.04)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.stroke();
    }

    ctx.setLineDash([3, 6]);
    ctx.strokeStyle = "rgba(77,141,255,0.45)";
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.18, t * 0.2, t * 0.2 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#FAFAFA";
    ctx.font = `600 ${Math.max(11, R * 0.15)}px ${family}`;
    ctx.fillText("shared", cx, cy - R * 0.11);
    ctx.fillText("memory", cx, cy + R * 0.11);
  });

  return (
    <figure className="relative h-[320px] w-full sm:h-[400px] lg:h-[440px]">
      <canvas ref={ref} className="absolute inset-0 h-full w-full font-mono" role="img" aria-label="Processes passing messages through a ring of shared memory" />
      <figcaption className="absolute inset-x-0 -bottom-6 text-center font-mono text-[10px] text-muted">Illustrative animation.</figcaption>
    </figure>
  );
}
