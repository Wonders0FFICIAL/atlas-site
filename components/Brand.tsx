"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Logo from "./Logo";
import { NAME, links } from "@/lib/site";

export default function Brand({ collapsed }: { collapsed: boolean }) {
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const open = !collapsed || hover;

  return (
    <a
      href={links.home}
      aria-label="Atlas home"
      className="group flex items-center justify-self-start"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <span className="relative z-10 flex [&>svg]:h-9 [&>svg]:w-9 lg:[&>svg]:h-11 lg:[&>svg]:w-11 rounded-full transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(77,141,255,0.65)]">
        <Logo size={28} inverted={open} />
      </span>
      <span className="block overflow-hidden" aria-hidden="true">
        <motion.span
          className="block pl-2 pr-1 text-xl lg:pl-3 lg:text-[28px] font-semibold tracking-display"
          initial={false}
          animate={open ? { x: "0%", opacity: 1 } : { x: "-100%", opacity: 0 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 22 }}
        >
          {NAME}
        </motion.span>
      </span>
    </a>
  );
}
