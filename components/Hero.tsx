"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import HeroVisual from "./HeroVisual";
import ScrambleWord from "./ScrambleWord";
import { links } from "@/lib/site";
import { ChannelWindow, LayoutWindow, ReceiveWindow, SendWindow, ServeWindow } from "./mock/Windows";

const WORDS = ["copying", "waiting", "locking", "blocking"];

const TABS = [
  { id: "channel", label: "Channel", View: ChannelWindow },
  { id: "send", label: "Send", View: SendWindow },
  { id: "receive", label: "Receive", View: ReceiveWindow },
  { id: "serve", label: "Serve", View: ServeWindow },
  { id: "layout", label: "Layout", View: LayoutWindow },
];

const DURATION = 6000;

function AppWindow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (paused || reduce) return;
    let raf = 0;
    let start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setProgress(p);
      if (p >= 1) {
        setActive((a) => (a + 1) % TABS.length);
        start = now;
        setProgress(0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, active, reduce]);

  const View = TABS[active].View;

  return (
    <div
      className="mx-auto mt-16 max-w-[1100px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div role="tablist" aria-label="Atlas code examples" className="grid grid-cols-2 gap-px overflow-hidden rounded-t-xl border border-b-0 border-hair bg-hair sm:grid-cols-5">
        {TABS.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              type="button"
              onClick={() => {
                setActive(i);
                setProgress(0);
              }}
              className={`relative bg-panel px-4 py-3 text-left transition-colors last:col-span-2 sm:last:col-span-1 ${on ? "text-ink" : "text-muted hover:text-ink"}`}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-[11px]">
                  <span className={on ? "text-accent" : ""}>0{i + 1}</span> {t.label}
                </span>
              </span>
              {on && (
                <motion.span layoutId="tab-line" className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
                  <span className="block h-full origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
                </motion.span>
              )}
            </button>
          );
        })}
      </div>
      <div className="min-w-0 rounded-b-xl border border-hair bg-panel/60 p-3 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={TABS[active].id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            role="tabpanel"
          >
            <View />
          </motion.div>
        </AnimatePresence>
        <p className="mt-3 text-center font-mono text-[10px] text-muted">
          Illustrative interface.
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
      <div className="section relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-6">
          <div>
            <p className="kicker text-accent">[ Rust · IPC · Shared memory ]</p>
            <h1 className="display mt-6 text-4xl font-semibold sm:text-6xl xl:text-7xl">
            Let processes talk.
            <br />
            Without <ScrambleWord words={WORDS} />.
          </h1>
            <p className="mt-8 max-w-xl text-lg text-muted">
              Atlas is a message passing API for shared memory, so processes on one machine can talk fast. atlas-web is a Rust web framework built to sit on top of it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={links.contact} className="btn-pill">Get started</a>
              <a href={links.how} className="btn-ghost">See how it works</a>
            </div>
          </div>
          <HeroVisual />
        </div>
        <AppWindow />
      </div>
    </section>
  );
}
