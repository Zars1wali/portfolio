"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  text: string;
}

/**
 * "On this page" for a case study. Marks the section being read, using an
 * IntersectionObserver on the headings. Without JavaScript it is still a
 * working list of links.
 */
export default function Toc({ items, label = "On this page" }: { items: TocItem[]; label?: string }) {
  const [current, setCurrent] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // The heading nearest the top of the reading area wins.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-88px 0px -62% 0px", threshold: 0 }
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-label={label}>
      {items.map((item) => (
        <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? "true" : undefined}>
          {item.text}
        </a>
      ))}
    </nav>
  );
}
