import Reveal from "./Reveal";

const PILLARS = [
  ["Projects and tasks", "Plan sprints and keep every task owned, estimated and visible."],
  ["Services", "See which backend services are healthy, deploying or degraded."],
  ["Reviews", "Review changes with checks and comments in one place."],
  ["Pipelines", "Build, test, scan and release with a clear path to production."],
  ["Timed security", "TASC grants access for a set time and ends it on its own."],
  ["Audit trail", "Every change, grant and release is recorded."],
];

const TILES = [
  ["Plan", "tasks and sprints"],
  ["Build", "services and pipelines"],
  ["Review", "diffs and checks"],
  ["Secure", "timed access"],
];

export default function Trust() {
  return (
    <section id="platform" className="section scroll-mt-28 py-24">
      <Reveal>
        <p className="kicker text-muted">[ Platform ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">
          Everything a backend team needs to stay on track.
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-hair bg-hair sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(([t, d], i) => (
            <div key={t} className="bg-obsidian p-6 transition-colors hover:bg-panel">
              <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <div className="mt-px grid gap-px overflow-hidden rounded-xl border border-hair bg-hair md:mt-6 md:grid-cols-[1fr_1.4fr]">
        <div className="grid grid-cols-2 gap-px bg-hair">
          {TILES.map(([n, l]) => (
            <div key={n} className="bg-panel p-6">
              <p className="font-mono text-2xl font-semibold tracking-display text-ink">{n}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">{l}</p>
            </div>
          ))}
        </div>
        <figure className="flex flex-col justify-between bg-panel p-8">
          <blockquote className="display text-2xl font-semibold sm:text-3xl">
            Backend work is easier when everything has an owner, a status and a clock.
          </blockquote>
          <figcaption className="mt-8 font-mono text-[11px] uppercase tracking-wider text-muted">The Atlas idea</figcaption>
        </figure>
      </div>
    </section>
  );
}
