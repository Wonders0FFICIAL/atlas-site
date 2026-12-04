"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { links } from "@/lib/site";

const nav = [
  { label: "Platform", href: links.platform },
  { label: "atlas-web", href: links.web },
  { label: "How it works", href: links.how },
  { label: "TASC", href: links.tasc },
  { label: "FAQ", href: links.faq },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-hair bg-obsidian/70 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <div className="section grid h-14 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <a href={links.home} className="flex items-center gap-2 font-semibold tracking-display">
          <Logo />
          <span>Atlas</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="transition-colors hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-3">
          <a href={links.contact} className="btn-pill">
            Get started <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </header>
  );
}
