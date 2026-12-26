import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import { Shared } from "@/components/site/Page";
import type { ProjectMeta, Tone } from "@/lib/content";

export const TONE_DOT: Record<Tone, string> = {
  live: "dot",
  building: "dot dot--building",
  done: "dot dot--done",
};

/**
 * A featured project on the home page: a real screen of the product, one plain
 * sentence, and up to three facts. The whole card is the link.
 */
export default function WorkCard({ project, eager = false }: { project: ProjectMeta; eager?: boolean }) {
  const facts = (project.metrics ?? []).slice(0, 3);
  const phone = project.coverKind === "phone";

  return (
    <Link href={`/projects/${project.slug}`} className="card">
      {project.cover ? (
        <div className="card__visual">
          {phone ? (
            <div className="viz viz--phone">
              <Image
                src={project.cover}
                alt={project.coverAlt ?? ""}
                width={540}
                height={990}
                sizes="250px"
                loading={eager ? "eager" : "lazy"}
              />
            </div>
          ) : (
            <Image
              src={project.cover}
              alt={project.coverAlt ?? ""}
              width={1440}
              height={900}
              sizes="(max-width: 1020px) 100vw, 600px"
              loading={eager ? "eager" : "lazy"}
            />
          )}
        </div>
      ) : project.diagram ? (
        <div className="card__visual">
          <div className="viz viz--diagram">
            <ol className="flow__row" aria-label={`How ${project.title} works`}>
              {project.diagram.map((step, index) => {
                const [title, note] = step.split("|");
                const last = index === project.diagram!.length - 1;
                return (
                  <li key={step} className={last ? "node node--accent" : "node"}>
                    <b>{title}</b>
                    {note ? <span>{note}</span> : null}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      ) : null}

      <div className="card__body">
        <div className="card__meta">
          <span className="eyebrow">
            <i className={TONE_DOT[project.tone] ?? "dot dot--done"} aria-hidden="true" />
            {project.status} · {project.period ?? project.year}
          </span>
          <span className="chip">{project.category}</span>
        </div>
        <div className="card__title">
          <Shared name={`project-title-${project.slug}`}>
            <h3 className="h3">{project.title}</h3>
          </Shared>
          <Arrow />
        </div>
        <p className="card__text">{project.summary}</p>
        {facts.length > 0 ? (
          <dl className="facts">
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <b>{fact.value}</b>
                  <span aria-hidden="true">{fact.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </Link>
  );
}
