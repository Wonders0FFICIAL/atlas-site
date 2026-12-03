import Reveal from "./Reveal";
import { BoardWindow, ServicesWindow, TascWindow } from "./mock/Windows";

const BLOCKS = [
  {
    kicker: "01 · Projects",
    title: "One board for every backend task.",
    View: BoardWindow,
    items: [
      ["Sprints and backlogs", "Plan the work and keep priorities clear."],
      ["Ownership", "Every task has an owner and a status."],
      ["Service tags", "Group work by service, database or worker."],
      ["Review built in", "Move from task to review without switching tools."],
    ],
  },
  {
    kicker: "02 · Services and pipelines",
    title: "See what is running, and what is about to.",
    View: ServicesWindow,
    items: [
      ["Service health", "Healthy, deploying or degraded at a glance."],
      ["Versioned releases", "Know which version runs where."],
      ["Pipeline steps", "Build, test, scan and deploy in order."],
      ["Clear failures", "See which step failed and why."],
    ],
  },
  {
    id: "tasc",
    kicker: "03 · TASC",
    title: "Access that ends on its own.",
    View: TascWindow,
    items: [
      ["Timed grants", "Give access for a set time, nothing longer."],
      ["Automatic expiry", "Access ends when the timer does."],
      ["Requests and approvals", "Know who asked for what, and who said yes."],
      ["Audit trail", "Every grant is recorded."],
    ],
  },
];

export default function DeepDives() {
  return (
    <section className="section space-y-28 py-16">
      {BLOCKS.map(({ id, kicker, title, View, items }, i) => (
        <div key={kicker} id={id} className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className={i % 2 ? "lg:order-2" : ""}>
            <View />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="kicker text-accent">[ {kicker} ]</p>
            <h2 className="display mt-4 text-3xl font-semibold sm:text-4xl">{title}</h2>
            <ul className="mt-8 divide-y divide-white/[0.08] border-y border-hair">
              {items.map(([t, d]) => (
                <li key={t} className="py-4">
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      ))}
    </section>
  );
}
