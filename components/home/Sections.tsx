import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import { Tool } from "@/components/ui/BrandIcon";
import CopyEmail from "@/components/ui/CopyEmail";
import WorkCard from "@/components/home/WorkCard";
import type { ProjectMeta } from "@/lib/content";
import { education, experience, profile, rules, skills, certifications } from "@/lib/profile";

type Titles = Record<string, string>;

/* ── Selected work ────────────────────────────────────────────────────────── */

export function Work({ projects, total }: { projects: ProjectMeta[]; total: number }) {
  return (
    <section id="work" className="section section--screen section--2screens" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="h2">
              Four systems, each built to be checked.
            </h2>
            <p className="lead">
              Each case study opens with the problem, my part in it, and the result. The
              architecture is one click further in.
            </p>
          </div>
          <Link className="btn btn--quiet" href="/projects">
            See all {total} projects
            <Arrow dir="right" />
          </Link>
        </div>
        <div className="work">
          {projects.map((project) => (
            <WorkCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Experience ───────────────────────────────────────────────────────────── */

export function Experience({ titles }: { titles: Titles }) {
  const degree = education[0];
  return (
    <section id="experience" className="section section--screen" aria-labelledby="experience-title">
      <div className="wrap split">
        <div className="split__aside">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title" className="h2">
            Where the work happened.
          </h2>
          <p className="lead">
            {degree.title} from {degree.issuer.split(",")[0]}, and {certifications.length} certificates
            in AI and security.
          </p>
          <Link className="btn btn--quiet" href="/resume">
            Read the full résumé
            <Arrow dir="right" />
          </Link>
        </div>

        <ol className="timeline">
          {experience.map((job) => (
            <li className="job" key={`${job.org}-${job.when}`}>
              <div className="job__when">
                {job.current ? <i className="dot" aria-hidden="true" /> : null}
                {job.when}
              </div>
              <div className="job__title">
                <h3>{job.role}</h3>
                <span>{job.org}</span>
                <span className="job__where">{job.where}</span>
              </div>
              <p>{job.summary}</p>
              {job.projects && job.projects.length > 0 ? (
                <div className="job__links">
                  {job.projects
                    .filter((slug) => titles[slug])
                    .map((slug) => (
                      <Link className="chip" key={slug} href={`/projects/${slug}`}>
                        {titles[slug]}
                        <Arrow />
                      </Link>
                    ))}
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Skills ───────────────────────────────────────────────────────────────── */

export function Skills({ titles }: { titles: Titles }) {
  return (
    <section id="skills" className="section section--screen" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">Skills</p>
            <h2 id="skills-title" className="h2">
              Tools I use, and where to check each one.
            </h2>
          </div>
        </div>
        <div className="matrix">
          {skills.map((row) => (
            <div className="matrix__row" key={row.area}>
              <h3>{row.area}</h3>
              <ul className="matrix__tools">
                {row.tools.map((tool) => (
                  <li key={tool}>
                    <Tool name={tool} />
                  </li>
                ))}
              </ul>
              <p className="matrix__proof">
                <span className="label">Used in</span>
                {row.provenIn
                  .filter((slug) => titles[slug])
                  .map((slug) => (
                    <Link className="link" key={slug} href={`/projects/${slug}`}>
                      {titles[slug]}
                    </Link>
                  ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Working rules (the type moment) ──────────────────────────────────────── */

const STATEMENT = "I would rather a system say nothing than guess.";

export function Rules({ titles }: { titles: Titles }) {
  return (
    <section id="rules" className="section section--screen section--band" aria-labelledby="rules-title">
      <div className="wrap">
        <p className="eyebrow" style={{ marginBottom: 20 }}>
          How I work
        </p>
        <h2 id="rules-title" className="statement" aria-label={STATEMENT}>
          {STATEMENT.split(" ").map((word, index) => (
            <span key={index} aria-hidden="true" style={{ "--i": index } as React.CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </h2>
        <div className="rules">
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
      </div>
    </section>
  );
}

/* ── Close ────────────────────────────────────────────────────────────────── */

export function Close() {
  return (
    <section id="contact" className="section section--screen" aria-labelledby="close-title" style={{ justifyContent: "center" }}>
      <div className="wrap close">
        <div>
          <p className="eyebrow" style={{ marginBottom: 20 }}>
            Contact
          </p>
          <h2 id="close-title">
            Hiring an AI engineer? <em>Email me.</em>
          </h2>
        </div>
        <div className="contact-list">
          <CopyEmail email={profile.email} />
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="label">LinkedIn</span>
            <b>umer-wali</b>
            <Arrow />
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            <span className="label">GitHub</span>
            <b>Zars1wali</b>
            <Arrow />
          </a>
          <Link href="/resume">
            <span className="label">Résumé</span>
            <b>Read it or download the PDF</b>
            <Arrow dir="right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
