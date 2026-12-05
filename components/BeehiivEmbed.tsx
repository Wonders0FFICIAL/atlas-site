"use client";

import { useEffect, useRef } from "react";

export default function BeehiivEmbed({ code }: { code: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    box.replaceChildren(document.createRange().createContextualFragment(code));
    return () => box.replaceChildren();
  }, [code]);

  return <div ref={ref} className="min-h-[56px] min-w-0 [&_iframe]:max-w-full" />;
}
