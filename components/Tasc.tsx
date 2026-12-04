import Reveal from "./Reveal";
import { links } from "@/lib/site";

export default function Tasc() {
  return (
    <section id="tasc" className="section scroll-mt-28 py-16">
      <Reveal>
        <div className="grid items-center overflow-hidden rounded-xl border border-hair bg-panel lg:grid-cols-[1.4fr_1fr]">
          <div className="p-8 sm:p-12">
            <p className="kicker text-accent">[ Security · TASC ]</p>
            <h2 className="display mt-4 text-3xl font-semibold sm:text-5xl">Timed Atlassian Security Controller.</h2>
            <p className="mt-5 max-w-lg text-muted">
              Atlas has TASC, its timed security controller. Full details of how it works are still to come.
            </p>
            <a href={links.contact} className="btn-pill mt-8">Ask about TASC</a>
          </div>
          <div className="dot-grid grid place-items-center border-t border-hair p-8 lg:h-full lg:border-l lg:border-t-0">
            <svg viewBox="0 0 200 200" className="w-full max-w-[240px]" aria-hidden="true">
              <circle cx="100" cy="100" r="88" fill="#0A0A0C" stroke="rgba(255,255,255,0.08)" />
              <circle cx="100" cy="100" r="74" fill="none" stroke="rgba(77,141,255,0.35)" strokeWidth="6" strokeDasharray="2 9.62" />
              <g className="sweep">
                <path d="M100 100V30" stroke="#4D8DFF" strokeWidth="2" strokeLinecap="round" />
                <circle cx="100" cy="30" r="4" fill="#4D8DFF" />
              </g>
              <rect x="82" y="94" width="36" height="28" rx="6" fill="#121215" stroke="#FAFAFA" strokeWidth="2" />
              <path d="M90 94v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#FAFAFA" strokeWidth="2" />
              <circle cx="100" cy="108" r="3" fill="#25E2A8" />
            </svg>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
