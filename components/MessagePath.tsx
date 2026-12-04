import Reveal from "./Reveal";

const PATHS = [
  { name: "Over a local socket", tone: "red", steps: ["Serialise", "Write", "Kernel buffer", "Read", "Deserialise"] },
  { name: "Over shared memory", tone: "mint", steps: ["Write to region", "Signal", "Read from region"] },
];

export default function MessagePath() {
  return (
    <section id="path" className="section scroll-mt-28 py-16">
      <Reveal>
        <p className="kicker text-muted">[ The message path ]</p>
        <h2 className="display mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl">Fewer stops between two processes.</h2>
      </Reveal>
      <div className="mt-12 space-y-4">
        {PATHS.map((p) => {
          const good = p.tone === "mint";
          return (
            <Reveal key={p.name}>
              <div className="panel p-5 sm:p-6">
                <p className={`kicker ${good ? "text-mint" : "text-diff"}`}>{good ? "+" : "-"} {p.name}</p>
                <div className="relative mt-5">
                  <span className="absolute inset-x-0 top-1/2 hidden h-px bg-white/10 md:block" aria-hidden="true">
                    <i className={`travel absolute -top-[3px] h-[7px] w-[7px] rounded-full ${good ? "bg-mint" : "bg-diff"}`} style={{ animationDuration: good ? "1.8s" : "3.6s" }} />
                  </span>
                  <ol className="relative flex flex-col gap-2 md:flex-row md:justify-between">
                    {p.steps.map((s) => (
                      <li key={s} className={`rounded-md border bg-obsidian px-4 py-2.5 text-center font-mono text-[12px] ${good ? "border-mint/30" : "border-diff/30"}`}>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[10px] text-muted">Illustrative comparison of the two general approaches, not a measurement of Atlas.</p>
    </section>
  );
}
