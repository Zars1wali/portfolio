import type { Metadata } from "next";
import Page from "@/components/site/Page";
import ProjectIndex, { type IndexRow } from "@/components/project/ProjectIndex";
import { getAllProjects } from "@/lib/content";

const description =
  "Every project, newest first: AI agents, machine learning, backends and coursework. Each one states its problem, my part in it, and the result.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Work", description },
};

export default function ProjectsPage() {
  const rows: IndexRow[] = getAllProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    category: p.category,
    status: p.status,
    tone: p.tone,
    period: String(p.year),
    role: p.role,
    stack: p.stack ?? [],
  }));

  return (
    <Page>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">Work</p>
          <h1 className="display">{rows.length} projects, each with its receipts.</h1>
          <p className="lead">
            Pick one and the first screen tells you the problem, what I built, my part in
            it, and the result. Numbers say where they come from.
          </p>
        </header>
        <section aria-label="All projects" style={{ paddingBottom: "clamp(64px, 10vh, 112px)" }}>
          <ProjectIndex rows={rows} />
        </section>
      </div>
    </Page>
  );
}
