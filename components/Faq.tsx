import Reveal from "./Reveal";

const QUESTIONS = [
  ["What is Atlas?", "A message passing IPC API for shared memory. Processes on one machine exchange messages through memory they share."],
  ["What is atlas-web?", "A backend web framework written in Rust, in the same family as hyper with tokio, or actix."],
  ["Does Atlas work across machines?", "Shared memory is local to one machine, so Atlas is described here for processes on the same machine."],
  ["Are the code samples the real API?", "No. They are illustrative, and names may change."],
  ["What is TASC?", "The Timed Atlassian Security Controller, part of Atlas. More details are still to come."],
  ["Where are benchmarks, platforms and licence details?", "They have not been published on this site yet. Email us if you need to know."],
];

export default function Faq() {
  return (
    <section id="faq" className="section scroll-mt-28 py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="kicker text-muted">[ FAQ ]</p>
          <h2 className="display mt-4 text-3xl font-semibold sm:text-5xl">Straight answers.</h2>
        </Reveal>
        <Reveal delay={0.05}>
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
        </Reveal>
      </div>
    </section>
  );
}
