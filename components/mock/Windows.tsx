import { Badge, WindowChrome } from "./Primitives";

const COLS: [string, [string, string, "mint" | "muted" | "red" | "orange"][]][] = [
  ["Backlog", [["API-12 · Rate limiter", "backend", "muted"], ["API-15 · Audit log table", "database", "muted"]]],
  ["In progress", [["API-9 · Token refresh", "auth", "orange"], ["API-11 · Queue retries", "worker", "orange"]]],
  ["Done", [["API-4 · Health checks", "infra", "mint"], ["API-6 · Schema v2", "database", "mint"]]],
];

export function BoardWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="projects · board" right={<Badge tone="muted">sprint 14</Badge>} />
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {COLS.map(([name, cards]) => (
          <div key={name} className="rounded-lg border border-hair bg-white/[0.02] p-3">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted">{name}</p>
            <div className="space-y-2">
              {cards.map(([t, tag, tone]) => (
                <div key={t} className="rounded-md border border-hair bg-panel p-3">
                  <p className="text-xs font-medium">{t}</p>
                  <div className="mt-2"><Badge tone={tone}>{tag}</Badge></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesWindow() {
  const rows: [string, string, string, "mint" | "orange" | "red"][] = [
    ["auth-service", "v2.4.1", "healthy", "mint"],
    ["billing-worker", "v1.9.0", "deploying", "orange"],
    ["search-api", "v3.0.2", "healthy", "mint"],
    ["notifier", "v0.8.7", "degraded", "red"],
  ];
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="services" right={<Badge tone="mint">3 / 4 healthy</Badge>} />
      <div className="divide-y divide-white/[0.08]">
        {rows.map(([n, v, s, t]) => (
          <div key={n} className="flex items-center justify-between px-5 py-3.5">
            <div>
              <p className="font-mono text-sm">{n}</p>
              <p className="font-mono text-[11px] text-muted">{v}</p>
            </div>
            <Badge tone={t}>{s}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewWindow() {
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="review · token-refresh.ts" right={<Badge tone="orange">needs review</Badge>} />
      <div className="font-mono text-[11px] leading-6">
        <div className="px-4 text-muted">@@ refreshToken()</div>
        <div className="bg-diff/10 px-4 text-diff">- const ttl = 86400;</div>
        <div className="bg-mint/10 px-4 text-mint">+ const ttl = config.tokenTtl;</div>
        <div className="bg-mint/10 px-4 text-mint">+ if (isExpired(token, ttl)) revoke(token);</div>
        <div className="px-4 text-muted">  return issue(user);</div>
      </div>
      <div className="m-4 rounded-lg border border-hair p-3 text-sm">
        <p className="kicker text-muted">Checks</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge tone="mint">tests passed</Badge>
          <Badge tone="mint">lint clean</Badge>
          <Badge tone="orange">1 comment</Badge>
        </div>
      </div>
    </div>
  );
}

export function PipelineWindow() {
  const steps: [string, string, "mint" | "orange" | "muted"][] = [
    ["Build", "42s", "mint"],
    ["Test", "1m 10s", "mint"],
    ["Scan", "running", "orange"],
    ["Deploy", "waiting", "muted"],
  ];
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="pipeline · release 2.5" right={<Badge tone="orange">running</Badge>} />
      <div className="grid gap-3 p-4 sm:grid-cols-4">
        {steps.map(([n, t, tone], i) => (
          <div key={n} className="rounded-lg border border-hair bg-white/[0.02] p-4">
            <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
            <p className="mt-4 font-medium">{n}</p>
            <div className="mt-2"><Badge tone={tone}>{t}</Badge></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TascWindow() {
  const rows: [string, string, string, "mint" | "orange" | "red"][] = [
    ["prod-db · read", "alex", "00:42:10 left", "mint"],
    ["deploy-key", "sam", "00:09:30 left", "orange"],
    ["admin-console", "jo", "expired", "red"],
  ];
  return (
    <div className="panel overflow-hidden">
      <WindowChrome title="tasc · timed access" right={<Badge tone="mint">enforced</Badge>} />
      <div className="divide-y divide-white/[0.08]">
        {rows.map(([r, u, t, tone]) => (
          <div key={r} className="flex items-center justify-between gap-4 px-5 py-3.5">
            <div>
              <p className="font-mono text-sm">{r}</p>
              <p className="text-xs text-muted">granted to {u}</p>
            </div>
            <Badge tone={tone}>{t}</Badge>
          </div>
        ))}
      </div>
      <div className="m-4 rounded-lg border border-dashed border-hair px-4 py-3 text-xs text-muted">
        Access ends on its own when the timer does.
      </div>
    </div>
  );
}
