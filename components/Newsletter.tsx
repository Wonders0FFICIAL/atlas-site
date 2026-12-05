"use client";

import { useState } from "react";
import { BUTTONDOWN_USERNAME, EMAIL, links } from "@/lib/site";

export default function Newsletter() {
  const [opened, setOpened] = useState(false);

  const hosted = BUTTONDOWN_USERNAME !== "";

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    if (hosted) return;
    e.preventDefault();
    const address = String(new FormData(e.currentTarget).get("email"));
    const subject = encodeURIComponent("Subscribe to Atlas updates");
    const body = encodeURIComponent(`Please subscribe ${address} to Atlas updates.`);
    window.location.href = `${links.mail}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form
      onSubmit={submit}
      action={hosted ? `https://buttondown.com/api/emails/embed-subscribe/${BUTTONDOWN_USERNAME}` : undefined}
      method={hosted ? "post" : undefined}
      target={hosted ? "_blank" : undefined}
      className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 rounded-lg border border-hair bg-panel/50 p-5 lg:grid-cols-[auto_1fr_1.2fr] lg:gap-8 lg:px-8">
      {hosted && <input type="hidden" name="embed" value="1" />}
      <p className="text-sm font-semibold text-accent">Sign up for our newsletter</p>
      <div className="flex min-w-0 gap-3">
        <label htmlFor="nl" className="sr-only">Email</label>
        <input
          id="nl"
          name="email"
          type="email"
          required
          placeholder="youremail@domain.com"
          className="min-w-0 flex-1 rounded-md border border-hair bg-obsidian px-4 py-2.5 text-sm outline-none placeholder:text-muted focus:border-accent"
        />
        <button type="submit" className="rounded-md border border-hair bg-white/[0.04] px-5 text-sm font-semibold transition-colors hover:bg-white/10">
          Subscribe
        </button>
      </div>
      <div className="text-[11px] leading-relaxed text-muted">
        <p>
          By signing up, you agree to our{" "}
          <a href={links.terms} className="text-ink underline underline-offset-2">Terms of Use</a>{" "}
          and consent to receive occasional release notes, breaking change alerts, and security updates from Atlas. You can opt out at any time, and your data will be handled in accordance with our{" "}
          <a href={links.privacy} className="text-ink underline underline-offset-2">Privacy Policy</a>.
        </p>
        <p role="status" className={opened ? "mt-2 text-mint" : "sr-only"}>
          {opened ? `Send the email that just opened to finish signing up. If nothing opened, write to ${EMAIL}.` : ""}
        </p>
      </div>
    </form>
  );
}
