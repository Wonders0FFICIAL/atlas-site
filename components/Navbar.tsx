"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Brand from "./Brand";
import { links } from "@/lib/site";

const nav = [
  { id: "platform", label: "Platform", href: links.platform },
  { id: "web", label: "atlas-web", href: links.web },
  { id: "how", label: "How it works", href: links.how },
  { id: "tasc", label: "TASC", href: links.tasc },
  { id: "faq", label: "FAQ", href: links.faq },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");
  const [hovered, setHovered] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      const line = window.innerHeight * 0.35;
      const found = nav.find((n) => {
        const r = document.getElementById(n.id)?.getBoundingClientRect();
        return r && r.top <= line && r.bottom > line;
      });
      setCurrent(found?.id ?? "");
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 lg:pt-4">
      <div
        className={`pointer-events-auto mx-auto grid h-16 grid-cols-[1fr_auto] items-center rounded-full border pl-3 pr-2 lg:h-20 lg:pl-5 lg:pr-3 transition-all duration-500 lg:grid-cols-[1fr_auto_1fr] ${
          solid
            ? "max-w-[1100px] border-white/10 bg-panel/75 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
            : "max-w-[1178px] border-transparent bg-transparent"
        }`}
      >
        <Brand collapsed={scrolled} />
        <nav className="hidden items-center text-[17px] font-medium lg:flex" aria-label="Primary" onMouseLeave={() => setHovered("")}>
          {nav.map((n) => {
            const on = current === n.id;
            return (
              <a
                key={n.id}
                href={n.href}
                aria-current={on ? "location" : undefined}
                onMouseEnter={() => setHovered(n.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-3 transition-colors xl:px-5 ${on || hovered === n.id ? "text-ink" : "text-muted"}`}
              >
                {hovered === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                )}
                <span className="relative">{n.label}</span>
                <span className={`absolute bottom-1 left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_#4D8DFF] transition-all duration-300 ${on ? "w-6 opacity-100" : "w-0 opacity-0"}`} aria-hidden="true" />
              </a>
            );
          })}
        </nav>
        <div className="flex items-center justify-end gap-2">
          <a href={links.contact} className="btn-nav group">
            Get started
            <span className="hidden h-7 w-7 min-[390px]:grid lg:h-9 lg:w-9 lg:text-lg place-items-center rounded-full bg-obsidian text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45" aria-hidden="true">&rarr;</span>
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="relative h-12 w-12 shrink-0 rounded-full border border-white/10 bg-white/[0.05] lg:hidden"
          >
            <span className={`absolute left-[13px] h-0.5 w-5 rounded-full bg-ink transition-all duration-300 ${open ? "top-[22px] rotate-45" : "top-[17px]"}`} />
            <span className={`absolute left-[13px] h-0.5 w-5 rounded-full bg-ink transition-all duration-300 ${open ? "top-[22px] -rotate-45" : "top-[27px]"}`} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mt-2 rounded-3xl border border-white/10 bg-panel/95 p-2 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            {nav.map((n, i) => (
              <a key={n.id} href={n.href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-4 text-lg font-medium transition-colors hover:bg-white/[0.06]">
                <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                {n.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
