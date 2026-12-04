"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const SIZE = 12;

export default function RingDemo() {
  const [ring, setRing] = useState({ read: 0, count: 3 });
  const write = (ring.read + ring.count) % SIZE;
  const full = ring.count === SIZE;
  const empty = ring.count === 0;

  return (
    <section id="ring" className="section scroll-mt-28 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="kicker text-accent">[ Try the idea ]</p>
          <h2 className="display mt-4 text-3xl font-semibold sm:text-4xl">One region, one writer, one reader.</h2>
          <p className="mt-5 text-muted">
            A ring buffer is a common way to pass messages through shared memory. The producer fills slots, the consumer drains them, and both wrap around the same region.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" disabled={full} onClick={() => setRing((r) => ({ ...r, count: Math.min(r.count + 1, SIZE) }))} className="btn-pill disabled:opacity-40">
              Send message
            </button>
            <button type="button" disabled={empty} onClick={() => setRing((r) => (r.count ? { read: (r.read + 1) % SIZE, count: r.count - 1 } : r))} className="btn-ghost disabled:opacity-40">
              Receive message
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="panel p-5 sm:p-6">
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {Array.from({ length: SIZE }, (_, i) => {
                const used = (i - ring.read + SIZE) % SIZE < ring.count;
                return (
                  <div key={i} className={`flex h-20 flex-col items-center justify-between rounded-md border py-2 font-mono text-[10px] transition-colors ${used ? "border-accent/50 bg-accent/20 text-ink" : "border-hair bg-obsidian text-muted"}`}>
                    <span>{String(i).padStart(2, "0")}</span>
                    <span className="flex gap-1">
                      {i === write && <b className="text-mint">W</b>}
                      {i === ring.read && <b className="text-diff">R</b>}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 font-mono text-[11px] text-muted" role="status">
              {ring.count} of {SIZE} slots in use{full ? ". Full: the producer has to wait." : empty ? ". Empty: the consumer has to wait." : "."}
            </p>
            <p className="mt-3 border-t border-hair pt-3 font-mono text-[10px] text-muted">Illustrative concept. It does not describe Atlas internals.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
