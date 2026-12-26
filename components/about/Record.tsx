import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import { Tool } from "@/components/ui/BrandIcon";
import type { Credential, Job, SkillArea } from "@/lib/profile";

type Titles = Record<string, string>;

/** Full work history: each job with its points and the projects that back it. */
export function Timeline({ jobs, titles }: { jobs: Job[]; titles: Titles }) {
  return (
    <ol className="timeline">
      {jobs.map((job) => (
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
          {job.points ? (
            <ul className="job__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
          {job.projects && job.projects.some((slug) => titles[slug]) ? (
            <div className="job__links no-print">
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
  );
}

export function Credentials({ items }: { items: Credential[] }) {
  return (
    <ul className="creds">
      {items.map((item) => (
        <li className="cred" key={item.title}>
          <span className="when">{item.when || "Undated"}</span>
          <b>{item.title}</b>
          <span>{item.issuer}</span>
        </li>
      ))}
    </ul>
  );
}

export function SkillMatrix({ rows, titles }: { rows: SkillArea[]; titles: Titles }) {
  return (
    <div className="matrix">
      {rows.map((row) => (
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
  );
}
