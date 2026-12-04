import Navbar from "./Navbar";
import Footer from "./Footer";
import { EMAIL, links } from "@/lib/site";

export type LegalSection = { h: string; p: string[] };

export default function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <Navbar />
      <main className="section pb-24 pt-32">
        <article className="mx-auto max-w-2xl">
          <p className="kicker text-accent">[ Legal ]</p>
          <h1 className="display mt-4 text-4xl font-semibold sm:text-6xl">{title}</h1>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">Last updated {updated}</p>
          <p className="mt-8 text-lg text-muted">{intro}</p>
          {sections.map((s, i) => (
            <section key={s.h} className="mt-10 border-t border-hair pt-8">
              <h2 className="text-xl font-semibold tracking-display">{i + 1}. {s.h}</h2>
              {s.p.map((t) => (
                <p key={t} className="mt-4 text-sm leading-7 text-ink/80">{t}</p>
              ))}
            </section>
          ))}
          <p className="mt-10 border-t border-hair pt-8 text-sm text-muted">
            Questions? Email <a href={links.mail} className="text-accent underline underline-offset-2">{EMAIL}</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
