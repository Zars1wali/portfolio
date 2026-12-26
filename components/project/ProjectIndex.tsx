"use client";

import Link from "next/link";
import { useState } from "react";
import Arrow from "@/components/ui/Arrow";

export interface IndexRow {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  tone: "live" | "building" | "done";
  period: string;
  role: string;
  stack: string[];
}

const TONE_DOT = { live: "dot", building: "dot dot--building", done: "dot dot--done" } as const;

/**
 * Every project as one scannable row, with a filter by kind of work.
 * Filtering happens in the browser: the full list is in the HTML, so the page
 * reads the same with JavaScript off.
 */
export default function ProjectIndex({ rows }: { rows: IndexRow[] }) {
  const [active, setActive] = useState<string>("All");
  const categories = ["All", ...Array.from(new Set(rows.map((row) => row.category)))];
  const count = (category: string) =>
    category === "All" ? rows.length : rows.filter((row) => row.category === category).length;
  const shown = active === "All" ? rows : rows.filter((row) => row.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by kind of work">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="filter"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
          >
            {category}
            <i>{count(category)}</i>
          </button>
        ))}
      </div>

      <ul className="rows" aria-live="polite">
        {shown.map((row) => (
          <li key={row.slug}>
            <Link href={`/projects/${row.slug}`} className="row">
              <span className="row__year">{row.period}</span>
              <div className="row__main">
                <h2 className="row__title">{row.title}</h2>
                <p>{row.tagline}</p>
              </div>
              <div className="row__meta">
                <span>{row.role}</span>
                <span className="label">{row.stack.slice(0, 4).join(" · ")}</span>
              </div>
              <span className="row__status">
                <i className={TONE_DOT[row.tone] ?? TONE_DOT.done} aria-hidden="true" />
                {row.status}
              </span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
