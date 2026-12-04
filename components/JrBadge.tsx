import { JR_URL } from "@/lib/site";

export default function JrBadge() {
  return (
    <a href={JR_URL} className="group inline-flex items-center gap-3 rounded-full border border-hair bg-panel py-1.5 pl-1.5 pr-4 text-sm text-muted transition-colors hover:border-white/25 hover:text-ink">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-obsidian">
        <img src="/jr-logo.png" alt="" width={22} height={22} />
      </span>
      <span>
        A <span className="font-semibold text-ink">JR.</span> product
      </span>
      <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">&rarr;</span>
    </a>
  );
}
