import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import Page from "@/components/site/Page";
import GitHubActivity from "@/components/lab/GitHubActivity";
import { getAllLab } from "@/lib/content";
import { fetchGitHubStats } from "@/lib/github";

const description =
  "A year of GitHub activity, refreshed daily, and notes on how this site was built and hardened.";

export const metadata: Metadata = {
  title: "Lab",
  description,
  alternates: { canonical: "/lab" },
  openGraph: { title: "Lab", description },
};

// Rebuild this page once a day to pick up fresh GitHub data.
export const revalidate = 86400;

export default async function LabPage() {
  // Fetched on the server: the token never reaches the browser.
  const stats = await fetchGitHubStats();
  const notes = getAllLab();
  const username = process.env.GITHUB_USERNAME ?? "Zars1wali";

  return (
    <Page>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">Lab</p>
          <h1 className="display">Activity and build notes.</h1>
          <p className="lead">
            What I have been committing, pulled from GitHub once a day, and notes on how this
            site is built and secured.
          </p>
        </header>

        <section aria-labelledby="activity-title" style={{ paddingBottom: "clamp(40px, 7vh, 72px)" }}>
          <h2 id="activity-title" className="eyebrow" style={{ marginBottom: 20 }}>
            GitHub activity
          </h2>
          <GitHubActivity stats={stats} username={username} />
        </section>

        <section className="block" aria-labelledby="notes-title" style={{ paddingBottom: "clamp(64px, 10vh, 112px)" }}>
          <h2 id="notes-title" className="eyebrow" style={{ marginBottom: 20 }}>
            Notes
          </h2>
          {notes.length === 0 ? (
            <p className="lead">No notes yet.</p>
          ) : (
            <ul className="rows">
              {notes.map((note) => (
                <li key={note.slug}>
                  <Link className="row" style={{ gridTemplateColumns: "64px minmax(0, 1fr) auto 24px" }} href={`/lab/${note.slug}`}>
                    <span className="row__year">{note.year}</span>
                    <div className="row__main">
                      <h3 className="row__title">{note.title}</h3>
                      <p>{note.summary}</p>
                    </div>
                    <span className="row__status">{note.wip ? "In progress" : "Note"}</span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Page>
  );
}
