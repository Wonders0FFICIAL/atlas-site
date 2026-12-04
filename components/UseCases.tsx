import Reveal from "./Reveal";

const CASES = [
  ["Web to worker", "A request comes in over HTTP and slow work is handed to another process on the same machine."],
  ["Data pipelines", "Stages run as separate processes and pass messages down the line."],
  ["Sidecars", "A helper process for logging or metrics receives events from the main service."],
  ["Isolated services", "Parts of a system run apart, so one can restart without taking the rest into its address space."],
];

export default function UseCases() {
  return (
    <section id="uses" className="section scroll-mt-28 py-24">
      <Reveal>
        <p className="kicker text-muted">[ Use cases ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">Where local message passing fits.</h2>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {CASES.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.04}>
            <div className="panel h-full p-6 transition-colors hover:border-accent/40">
              <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
