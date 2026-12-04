import Reveal from "./Reveal";
import { ChannelWindow, LayoutWindow, ServeWindow } from "./mock/Windows";

const BLOCKS = [
  {
    kicker: "01 · Atlas",
    title: "Message passing over shared memory.",
    View: ChannelWindow,
    items: [
      ["Named channels", "Create a channel once and open it by name from any process."],
      ["Typed messages", "Send Rust types, not loose bytes."],
      ["Shared memory", "Channels live in memory the processes share."],
      ["Async ready", "Send and receive with await."],
    ],
  },
  {
    id: "web",
    kicker: "02 · atlas-web",
    title: "A Rust web framework on top.",
    View: ServeWindow,
    items: [
      ["Routes and handlers", "Plain async functions become HTTP endpoints."],
      ["Async from the ground up", "Built for tokio style runtimes."],
      ["Extractors and JSON", "Pull data from requests and return typed responses."],
      ["Talks to Atlas", "Hand work to other processes through channels."],
    ],
  },
  {
    kicker: "03 · Together",
    title: "From the web request to the worker.",
    View: LayoutWindow,
    items: [
      ["One machine", "Processes share a region of memory."],
      ["Producers and consumers", "Any process can send, any process can receive."],
      ["Web in front", "atlas-web takes the request and passes it on."],
      ["Small moving parts", "Fewer layers between your services."],
    ],
  },
];

export default function DeepDives() {
  return (
    <section className="section space-y-28 py-16">
      {BLOCKS.map(({ id, kicker, title, View, items }, i) => (
        <div key={kicker} id={id} className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className={i % 2 ? "min-w-0 lg:order-2" : "min-w-0"}>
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
