import { useId } from "react";
import { Badge, WindowChrome } from "./Primitives";

const KEYWORDS = /^(use|let|mut|fn|async|await|pub|struct|impl|move|loop|match|Ok|Err|Some|None)$/;

function tokens(line: string) {
  return line.split(/(\s+|"[^"]*"|\/\/.*|::|[(){}<>,;.&?|=])/).filter((t) => t !== "");
}

function Line({ text, tone }: { text: string; tone?: "add" | "dim" }) {
  const bg = tone === "add" ? "bg-mint/10" : "";
  return (
    <div className={`whitespace-pre px-4 ${bg}`}>
      {tokens(text).map((t, i) => {
        let cls = "text-ink/90";
        if (t.startsWith("//")) cls = "text-muted";
        else if (t.startsWith('"')) cls = "text-mint";
        else if (KEYWORDS.test(t)) cls = "text-accent";
        else if (/^[A-Z][A-Za-z0-9]*$/.test(t)) cls = "text-sky-300";
        return (
          <span key={i} className={cls}>
            {t}
          </span>
        );
      })}
      {text === "" ? " " : null}
    </div>
  );
}

function Code({ title, badge, lines, note }: { title: string; badge: string; lines: string[]; note?: string }) {
  return (
    <div className="panel flex h-full flex-col overflow-hidden">
      <WindowChrome title={title} right={<Badge tone="muted">{badge}</Badge>} />
      <div className="flex-1 overflow-x-auto py-4 font-mono text-[12px] leading-6">
        {lines.map((l, i) => (
          <Line key={i} text={l} />
        ))}
      </div>
      {note && <p className="border-t border-hair px-4 py-2.5 font-mono text-[10px] text-muted">{note}</p>}
    </div>
  );
}

const NOTE = "Illustrative API. Names may change.";

export function ChannelWindow() {
  return (
    <Code
      title="channel.rs"
      badge="atlas"
      note={NOTE}
      lines={[
        "use atlas::Channel;",
        "",
        "// A named channel backed by shared memory",
        'let orders = Channel::<Order>::create("orders")?;',
        "",
        "// Any process on the machine can open it by name",
        'let same = Channel::<Order>::open("orders")?;',
      ]}
    />
  );
}

export function SendWindow() {
  return (
    <Code
      title="producer.rs"
      badge="process A"
      note={NOTE}
      lines={[
        'let tx = Channel::<Order>::open("orders")?.sender();',
        "",
        "loop {",
        "    let order = next_order().await;",
        "    tx.send(order).await?;",
        "}",
      ]}
    />
  );
}

export function ReceiveWindow() {
  return (
    <Code
      title="consumer.rs"
      badge="process B"
      note={NOTE}
      lines={[
        'let mut rx = Channel::<Order>::open("orders")?.receiver();',
        "",
        "while let Some(order) = rx.recv().await {",
        "    handle(order).await;",
        "}",
      ]}
    />
  );
}

export function ServeWindow() {
  return (
    <Code
      title="main.rs · atlas-web"
      badge="atlas-web"
      note={NOTE}
      lines={[
        "use atlas_web::{App, Json};",
        "",
        "#[atlas_web::main]",
        "async fn main() {",
        "    let app = App::new().get(\"/orders/:id\", get_order);",
        '    app.listen("0.0.0.0:8080").await;',
        "}",
        "",
        "async fn get_order(id: u64) -> Json<Order> {",
        "    Json(lookup(id).await)",
        "}",
      ]}
    />
  );
}

export function LayoutWindow() {
  const arrow = useId();
  return (
    <div className="panel flex h-full flex-col overflow-hidden">
      <WindowChrome title="architecture" right={<Badge tone="muted">one machine</Badge>} />
      <div className="grid flex-1 items-center p-4">
        <svg viewBox="0 0 640 260" className="w-full" role="img" aria-label="Two processes exchange messages through a shared memory region, and atlas-web serves HTTP from the same machine.">
          <defs>
            <marker id={arrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="#4D8DFF" />
            </marker>
          </defs>
          <rect x="20" y="40" width="150" height="70" rx="10" fill="#121215" stroke="rgba(255,255,255,0.14)" />
          <text x="95" y="82" textAnchor="middle" fill="#FAFAFA" fontSize="14" fontFamily="monospace">process A</text>
          <rect x="470" y="40" width="150" height="70" rx="10" fill="#121215" stroke="rgba(255,255,255,0.14)" />
          <text x="545" y="82" textAnchor="middle" fill="#FAFAFA" fontSize="14" fontFamily="monospace">process B</text>
          <rect x="200" y="30" width="240" height="90" rx="12" fill="rgba(77,141,255,0.08)" stroke="#4D8DFF" strokeDasharray="5 4" />
          <text x="320" y="56" textAnchor="middle" fill="#4D8DFF" fontSize="11" fontFamily="monospace">SHARED MEMORY</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={218 + i * 42} y="72" width="34" height="30" rx="5" fill={i < 3 ? "#4D8DFF" : "#17171b"} opacity={i < 3 ? 0.85 - i * 0.2 : 1} stroke="rgba(255,255,255,0.14)" />
          ))}
          <path d="M170 75H200" stroke="#4D8DFF" strokeWidth="2" markerEnd={`url(#${arrow})`} />
          <path d="M440 75H470" stroke="#4D8DFF" strokeWidth="2" markerEnd={`url(#${arrow})`} />
          <rect x="200" y="170" width="240" height="64" rx="10" fill="#121215" stroke="rgba(255,255,255,0.14)" />
          <text x="320" y="208" textAnchor="middle" fill="#FAFAFA" fontSize="14" fontFamily="monospace">atlas-web</text>
          <path d="M320 120V170" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="20" y="214" fill="#8E8E98" fontSize="11" fontFamily="monospace">HTTP</text>
          <path d="M20 224H200" stroke="#25E2A8" strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
        </svg>
      </div>
      <p className="border-t border-hair px-4 py-2.5 font-mono text-[10px] text-muted">Illustrative diagram.</p>
    </div>
  );
}
