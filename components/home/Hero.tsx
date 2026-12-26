import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import AgentRun from "@/components/home/AgentRun";
import { TONE_DOT } from "@/components/home/WorkCard";
import type { ProjectMeta } from "@/lib/content";
import { profile } from "@/lib/profile";

const STACK = ["Python", "LangGraph", "FastAPI", "PostgreSQL", "TypeScript"];

/**
 * First screen. It answers, without scrolling: who this is, what he does, where
 * he works now, what he builds with, and what is running today.
 */
export default function Hero({ proof }: { proof: ProjectMeta[] }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__ground" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="wrap hero__in">
        <div data-enter>
          <p className="hero__status" style={{ "--i": 0 } as React.CSSProperties}>
            <i className="dot" aria-hidden="true" />
            <span>
              <b>{profile.title}</b> at {profile.employer}
            </span>
          </p>
          <h1 id="hero-title" className="display" style={{ "--i": 1 } as React.CSSProperties}>
            I build AI agents that answer from data, not from guesses.
          </h1>
          <p className="lead" style={{ "--i": 2 } as React.CSSProperties}>
            Agent backends, the tests and guardrails that keep them honest, and the product
            around them. Right now that means AI features for a hospital platform.
          </p>
          <dl className="spec" style={{ "--i": 3 } as React.CSSProperties}>
            <dt>Now</dt>
            <dd>
              {profile.title}, {profile.employer}
            </dd>
            <dt>Before</dt>
            <dd>
              <ul>
                <li>FlyRank AI</li>
                <li>Zero Point Intel</li>
              </ul>
            </dd>
            <dt>Stack</dt>
            <dd>
              <ul>
                {STACK.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </dd>
            <dt>Based</dt>
            <dd>{profile.location}</dd>
          </dl>
          <div className="hero__cta" style={{ "--i": 4 } as React.CSSProperties}>
            <a className="btn btn--primary" href="#work">
              See selected work
              <Arrow dir="down" />
            </a>
            <Link className="btn btn--quiet" href="/resume">
              Read the résumé
              <Arrow dir="right" />
            </Link>
          </div>
        </div>

        <div data-enter>
          <div style={{ "--i": 3 } as React.CSSProperties}>
            <AgentRun />
          </div>
        </div>
      </div>

      <div className="proof">
        <div className="wrap proof__in">
          {proof.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="proof__item">
              <em>
                <i className={TONE_DOT[project.tone] ?? "dot dot--done"} aria-hidden="true" />
                {project.status}
              </em>
              <strong>
                {project.title}
                <Arrow />
              </strong>
              <span>{project.tagline}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
