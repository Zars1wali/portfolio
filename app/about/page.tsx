import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import Page from "@/components/site/Page";
import { Credentials, SkillMatrix, Timeline } from "@/components/about/Record";
import { getAllProjects } from "@/lib/content";
import {
  certifications,
  education,
  experience,
  profile,
  rules,
  securityTraining,
  skills,
} from "@/lib/profile";

const description =
  "Umer Wali is an AI engineer at Firnas Tech in Abbottabad, Pakistan. Experience, education, certificates and the tools he works with.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Umer Wali", description },
};

export default function AboutPage() {
  const titles = Object.fromEntries(getAllProjects().map((p) => [p.slug, p.title]));

  return (
    <Page>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">About</p>
          <h1 className="display">An engineer who checks the work, including his own.</h1>
        </header>

        <section className="split" aria-label="Introduction" style={{ paddingBottom: "clamp(40px, 7vh, 72px)" }}>
          <dl className="spec" style={{ alignSelf: "start" }}>
            <dt>Name</dt>
            <dd>{profile.name}</dd>
            <dt>Role</dt>
            <dd>
              {profile.title}, {profile.employer}
            </dd>
            <dt>Based</dt>
            <dd>{profile.location}</dd>
            <dt>Degree</dt>
            <dd>BS Cybersecurity, GIKI</dd>
            <dt>Email</dt>
            <dd>
              <a className="link link--line" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </dd>
          </dl>
          <div className="bio">
            <p>
              I build AI systems for places where a wrong answer costs something: a shop
              quoting a price, a hospital reading a claim, a patient checking their pulse
              before seeing a doctor.
            </p>
            <p>
              At <strong>Firnas Tech</strong> I work on the AI features of Sehatyar, a
              hospital management and telehealth platform. Before that I built and ran{" "}
              <Link className="link link--line" href="/projects/rabta-ai">
                Rabta AI
              </Link>
              , a WhatsApp sales agent in pilot with a retail client, and led a team of three
              on a marketplace for European craft brands.
            </p>
            <p>
              My degree is in cybersecurity, which is why I treat a model&apos;s output the way
              a security engineer treats user input: useful, and not to be trusted until it is
              checked.
            </p>
            <p>
              I build with AI coding agents. What I add is the part they do not do
              on their own: deciding what to build, writing the tests and evaluation sets that
              catch them out, and refusing to ship on a red run.
            </p>
          </div>
        </section>

        <section className="block" aria-labelledby="rules-title">
          <p className="eyebrow" style={{ marginBottom: 16 }}>How I work</p>
          <h2 id="rules-title" className="h2" style={{ marginBottom: 8 }}>
            Three rules, each one in code.
          </h2>
          <div className="rules" style={{ marginTop: 28 }}>
            {rules.map((rule, index) => (
              <article className="rule" key={rule.title}>
                <p className="label">
                  <b>0{index + 1}</b>Rule
                </p>
                <h3>{rule.title}</h3>
                <p>{rule.body}</p>
                {titles[rule.project] ? (
                  <Link href={`/projects/${rule.project}`}>
                    See it in {titles[rule.project]}
                    <Arrow dir="right" />
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="experience-title">
          <div className="section__head">
            <div>
              <p className="eyebrow">Experience</p>
              <h2 id="experience-title" className="h2">
                Work history
              </h2>
            </div>
            <Link className="btn btn--quiet" href="/resume">
              Open the résumé
              <Arrow dir="right" />
            </Link>
          </div>
          <Timeline jobs={experience} titles={titles} />
        </section>

        <section className="block" aria-labelledby="skills-title">
          <div className="section__head">
            <div>
              <p className="eyebrow">Skills</p>
              <h2 id="skills-title" className="h2">
                Tools, with the project that proves each
              </h2>
            </div>
          </div>
          <SkillMatrix rows={skills} titles={titles} />
          <p className="lead" style={{ marginTop: 28, maxWidth: "44em", fontSize: "1rem" }}>
            Also trained in, through the degree and certificates: {securityTraining.join(", ")}.
          </p>
        </section>

        <section className="block" aria-labelledby="education-title" style={{ paddingBottom: "clamp(64px, 10vh, 112px)" }}>
          <div className="split">
            <div>
              <p className="eyebrow" style={{ marginBottom: 16 }}>Education</p>
              <h2 id="education-title" className="h2">
                Degree and certificates
              </h2>
            </div>
            <div style={{ display: "grid", gap: 32 }}>
              <Credentials items={education} />
              <Credentials items={certifications} />
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
