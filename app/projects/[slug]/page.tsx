import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ChevronDown } from "lucide-react";
import Arrow from "@/components/ui/Arrow";
import BrandIcon from "@/components/ui/BrandIcon";
import Page, { Shared } from "@/components/site/Page";
import Toc from "@/components/project/Toc";
import VideoPlayer from "@/components/project/VideoPlayer";
import { mdxComponents } from "@/components/project/mdx";
import { TONE_DOT } from "@/components/home/WorkCard";
import {
  getHeadings,
  getNextProject,
  getProjectContent,
  getProjectSlugs,
  type Evidence,
  type ProjectMetric,
} from "@/lib/content";

/* ── Static generation: only the slugs that exist are served ─────────────── */
export const dynamicParams = false;

export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { meta } = getProjectContent(slug);
    return {
      title: meta.title,
      description: meta.summary,
      alternates: { canonical: `/projects/${slug}` },
      openGraph: { type: "article", title: meta.title, description: meta.summary },
      twitter: { card: "summary_large_image", title: meta.title, description: meta.summary },
    };
  } catch {
    return { title: "Project not found" };
  }
}

const EVIDENCE_LABEL: Record<Evidence, string> = {
  measured: "Measured",
  design: "By design",
  reported: "Reported",
};

/** Says where a number comes from. A measured number links to the file that backs it. */
function EvidenceTag({ metric }: { metric: ProjectMetric }) {
  if (!metric.kind) return null;
  const label = EVIDENCE_LABEL[metric.kind];
  if (metric.source) {
    return (
      <a
        className="evidence evidence--measured"
        href={metric.source}
        target="_blank"
        rel="noopener noreferrer"
        title={metric.sourceLabel ? `Source: ${metric.sourceLabel}` : "Open the source"}
      >
        {label}
        <Arrow />
      </a>
    );
  }
  return (
    <span className={metric.kind === "measured" ? "evidence evidence--measured" : "evidence"}>
      {label}
    </span>
  );
}

const GLANCE = [
  ["problem", "Problem"],
  ["built", "What I built"],
  ["role", "My part"],
  ["result", "Result"],
] as const;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let meta, content;
  try {
    ({ meta, content } = getProjectContent(slug));
  } catch {
    notFound();
  }

  const headings = getHeadings(content);
  const next = getNextProject(slug);
  const metrics = meta.metrics ?? [];
  const groups = meta.stackGroups ?? [];
  const hasBody = content.trim().length > 0;

  return (
    <Page>
      <article>
        <header className="wrap page-head case__head">
          <Link className="back label" href="/projects">
            <Arrow dir="left" />
            All work
          </Link>
          <div className="case__meta">
            <span className="chip">
              <i className={TONE_DOT[meta.tone] ?? "dot dot--done"} aria-hidden="true" />
              {meta.status}
            </span>
            <span className="chip">{meta.period ?? meta.year}</span>
            <span className="chip">{meta.category}</span>
            {meta.context ? <span className="chip">{meta.context}</span> : null}
          </div>
          <Shared name={`project-title-${slug}`}>
            <h1 className="display display--xl">{meta.title}</h1>
          </Shared>
          <p className="lead lead--xl">{meta.summary}</p>
          {meta.links && Object.values(meta.links).some(Boolean) ? (
            <div className="case__actions">
              {meta.links.live ? (
                <a className="btn btn--primary" href={meta.links.live} target="_blank" rel="noopener noreferrer">
                  Open the live site
                  <Arrow />
                </a>
              ) : null}
              {meta.links.repo ? (
                <a className="btn btn--quiet" href={meta.links.repo} target="_blank" rel="noopener noreferrer">
                  Read the code
                  <Arrow />
                </a>
              ) : null}
              {meta.links.docs ? (
                <a className="btn btn--quiet" href={meta.links.docs} target="_blank" rel="noopener noreferrer">
                  Read the spec
                  <Arrow />
                </a>
              ) : null}
              {meta.links.post ? (
                <a className="btn btn--quiet" href={meta.links.post} target="_blank" rel="noopener noreferrer">
                  See the walkthrough post
                  <Arrow />
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        <div className="wrap">
          {meta.glance ? (
            <section className="glance" aria-label="At a glance">
              {GLANCE.map(([key, label], index) => (
                <div className="glance__cell" key={key}>
                  <h2>
                    <b>0{index + 1}</b>
                    {label}
                  </h2>
                  <p>{meta.glance![key]}</p>
                </div>
              ))}
            </section>
          ) : null}

          {metrics.length > 0 ? (
            <dl className="metrics" data-count={metrics.length} aria-label="Key numbers">
              {metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <dd className="metric__value">{metric.value}</dd>
                  <dt className="metric__label">
                    {metric.label}
                    <EvidenceTag metric={metric} />
                  </dt>
                  {metric.note ? <dd className="metric__note">{metric.note}</dd> : null}
                </div>
              ))}
            </dl>
          ) : null}

          {groups.length > 0 ? (
            <section className="stackline" data-count={groups.length} aria-label="Stack">
              {groups.map((group) => (
                <div className="stackline__group" key={group.label}>
                  <h2 className="label">{group.label}</h2>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>
                        <BrandIcon name={item} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ) : null}

          {meta.video ? (
            <div className="case__media">
              <VideoPlayer {...meta.video} />
            </div>
          ) : null}
        </div>

        {hasBody ? (
          <div className={headings.length > 1 ? "wrap case__body" : "wrap case__body case__body--solo"}>
            {headings.length > 1 ? (
              <aside className="rail">
                <div>
                  <span className="label">On this page</span>
                  <Toc items={headings} />
                </div>
              </aside>
            ) : null}
            <div>
              {headings.length > 1 ? (
                <details className="toc-fold" style={{ marginBottom: 28 }}>
                  <summary>
                    On this page
                    <ChevronDown size={16} aria-hidden="true" />
                  </summary>
                  <Toc items={headings} label="On this page, short list" />
                </details>
              ) : null}
              <div className="prose">
                <MDXRemote
                  source={content}
                  options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
                  components={mdxComponents}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="wrap" style={{ paddingBlock: 48 }}>
            <p className="lead">The full write-up for this project is not written yet.</p>
          </div>
        )}

        {next ? (
          <nav className="next" aria-label="Next project">
            <div className="wrap">
              <Link href={`/projects/${next.slug}`}>
                <div>
                  <span className="label">Next project</span>
                  <span className="h2" style={{ display: "block" }}>
                    {next.title}
                  </span>
                  <p>{next.tagline}</p>
                </div>
                <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 20h28M24 10l10 10-10 10" />
                </svg>
              </Link>
            </div>
          </nav>
        ) : null}
      </article>
    </Page>
  );
}
