
import type { ReactNode } from "react";

const QUESTIONS: [string, ReactNode][] = [
  ["What is Atlas?", "A message passing IPC API for shared memory. Processes on one machine exchange messages through memory they share."],
  [
    "Who makes Atlas?",
    <>
      Atlas is a product of JR., a software company. Learn more about us at{" "}
      <a
        href="https://jrofficial.org"
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline underline-offset-4"
      >
        jrofficial.org
      </a>
      .
    </>,
  ],
  ["What is atlas-web?", "A backend web framework written in Rust."],
  ["Does Atlas work across machines?", "Shared memory is local to one machine, so Atlas is described here for processes on the same machine."],
  ["Are the code samples the real API?", "No. They are illustrative, and names may change."],
  ["What is TASC?", "The Timed Atlassian Security Controller, part of Atlas."],
  ["Where are benchmarks, platforms and licence details?", "Email us if you need to know."],
];

export default function Faq() {
  return (
    <section id="faq" className="section scroll-mt-28 py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="kicker text-muted">[ FAQ ]</p>
          <h2 className="display mt-4 text-3xl font-semibold sm:text-5xl">Straight answers.</h2>
        </div>
        <div>
          <div className="divide-y divide-white/[0.08] border-y border-hair">
            {QUESTIONS.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="font-mono text-accent transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
