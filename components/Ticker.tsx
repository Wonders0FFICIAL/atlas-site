const TERMS = ["message passing", "shared memory", "named channels", "typed messages", "async send", "async receive", "atlas-web", "built in Rust", "TASC"];

export default function Ticker() {
  return (
    <div className="mt-20 max-sm:hidden overflow-hidden border-y border-hair py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden="true">
      <div className="ticker flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex">
            {TERMS.map((t) => (
              <li key={t} className="flex items-center gap-8 pr-8 font-mono text-[12px] uppercase tracking-wider text-muted">
                {t}
                <i className="h-1 w-1 rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
