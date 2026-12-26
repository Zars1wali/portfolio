import type { Metadata } from "next";
import { Download } from "lucide-react";
import Page from "@/components/site/Page";
import { Credentials, SkillMatrix, Timeline } from "@/components/about/Record";
import PrintButton from "@/components/ui/PrintButton";
import { getAllProjects } from "@/lib/content";
import { certifications, education, experience, profile, securityTraining, skills } from "@/lib/profile";

const description =
  "Résumé of Umer Wali, AI engineer: experience, skills, education and certificates, with a PDF to download.";

export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title: "Résumé of Umer Wali", description },
};

export default function ResumePage() {
  const titles = Object.fromEntries(getAllProjects().map((p) => [p.slug, p.title]));

  return (
    <Page>
      <div className="wrap" style={{ paddingBottom: "clamp(64px, 10vh, 112px)" }}>
        <header className="page-head no-print">
          <p className="eyebrow">Résumé</p>
          <h1 className="display">Résumé</h1>
          <p className="lead">
            The same facts as the rest of the site, on one page. Print it, or take the PDF.
          </p>
          <div className="case__actions">
            <a className="btn btn--primary" href={profile.links.resume} download="Umer_Wali_CV.pdf">
              Download the PDF
              <Download aria-hidden="true" />
            </a>
            <PrintButton />
          </div>
        </header>

        <article className="sheet">
          <p className="sheet__name">{profile.name}</p>
          <p className="lead" style={{ marginTop: 10, color: "var(--fg)" }}>
            {profile.title} at {profile.employer}
          </p>
          <p className="sheet__contact">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.links.linkedin}>linkedin.com/in/umer-wali-803271285</a>
            <a href={profile.links.github}>github.com/Zars1wali</a>
          </p>

          <h2>Summary</h2>
          <p style={{ marginTop: 14, maxWidth: "46em", color: "var(--fg-2)" }}>
            AI engineer building LLM agents and the tests, evaluation sets and guardrails that
            keep them accurate. Currently building AI features for a hospital platform. Founder
            of a WhatsApp sales agent in pilot with a retail client. Degree in cybersecurity.
          </p>

          <h2>Experience</h2>
          <Timeline jobs={experience} titles={titles} />

          <h2>Skills</h2>
          <SkillMatrix rows={skills} titles={titles} />
          <p style={{ marginTop: 16, color: "var(--fg-2)", maxWidth: "46em" }}>
            Security training: {securityTraining.join(", ")}.
          </p>

          <h2>Education</h2>
          <Credentials items={education} />

          <h2>Certificates</h2>
          <Credentials items={certifications} />
        </article>
      </div>
    </Page>
  );
}
