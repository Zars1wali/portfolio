import { GitFork, Star } from "lucide-react";
import Arrow from "@/components/ui/Arrow";
import type { GitHubStats } from "@/lib/github";

const CELL = 11;
const GAP = 3;

/** Maps a day's contribution count to one of five steps of the accent colour. */
function level(count: number, max: number): number {
  if (count <= 0) return 0;
  if (max <= 4) return Math.min(4, count);
  return Math.min(4, Math.ceil((count / max) * 4));
}

/**
 * A year of GitHub activity, fetched on the server by lib/github.ts and
 * refreshed once a day. `stats` is null when GitHub could not be reached:
 * the section then says so instead of showing empty boxes.
 */
export default function GitHubActivity({ stats, username }: { stats: GitHubStats | null; username: string }) {
  if (!stats) {
    return (
      <div className="panel">
        <p className="lead" style={{ fontSize: "1rem" }}>
          GitHub activity could not be loaded just now.{" "}
          <a className="link link--line" href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">
            Open the profile on GitHub
          </a>
          .
        </p>
      </div>
    );
  }

  const days = stats.calendar.flatMap((week) => week.contributionDays);
  const max = days.reduce((m, day) => Math.max(m, day.contributionCount), 0);
  const width = stats.calendar.length * (CELL + GAP) - GAP;
  const height = 7 * (CELL + GAP) - GAP;

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <dl className="stats">
        <div className="stat">
          <dd><b>{stats.totalContributions.toLocaleString("en-US")}</b></dd>
          <dt><span>Contributions, past year</span></dt>
        </div>
        <div className="stat">
          <dd><b>{stats.publicRepos}</b></dd>
          <dt><span>Public repositories</span></dt>
        </div>
        <div className="stat">
          <dd><b>{stats.longestStreak}</b></dd>
          <dt><span>Longest streak, days</span></dt>
        </div>
        <div className="stat">
          <dd><b>{stats.topLanguage}</b></dd>
          <dt><span>Most used language</span></dt>
        </div>
      </dl>

      <div className="panel">
        <p className="label">
          <span>Contributions by day</span>
          <span>github.com/{username}</span>
        </p>
        <div className="heat" tabIndex={0} role="region" aria-label="Contribution calendar">
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`${stats.totalContributions} contributions on GitHub in the past year`}
          >
            {stats.calendar.map((week, w) =>
              week.contributionDays.map((day, d) => (
                <rect
                  key={day.date}
                  x={w * (CELL + GAP)}
                  y={d * (CELL + GAP)}
                  width={CELL}
                  height={CELL}
                  data-l={level(day.contributionCount, max)}
                >
                  <title>{`${day.date}: ${day.contributionCount}`}</title>
                </rect>
              ))
            )}
          </svg>
        </div>
      </div>

      <div className="split" style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr)", gap: 24 }}>
        <div className="panel">
          <p className="label">
            <span>Languages by repository size</span>
          </p>
          <div className="bars">
            {stats.languages.map((language) => (
              <div className="bar" key={language.name}>
                <span>{language.name}</span>
                <span className="bar__track">
                  <span className="bar__fill" style={{ width: `${Math.max(2, language.percentage)}%`, display: "block" }} />
                </span>
                <span>{language.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <p className="label">
            <span>Recent repositories</span>
          </p>
          <ul className="rows" style={{ borderTop: 0 }}>
            {stats.pinnedRepos.map((repo) => (
              <li key={repo.name}>
                <a
                  className="row"
                  style={{ gridTemplateColumns: "minmax(0, 1fr) auto 24px", padding: "14px 0" }}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="row__main">
                    <h3 className="row__title" style={{ fontSize: "1.0625rem" }}>{repo.name}</h3>
                    {repo.description ? <p style={{ fontSize: "0.9375rem" }}>{repo.description}</p> : null}
                  </div>
                  <span className="row__status">
                    {repo.primaryLanguage?.name ?? ""}
                    {repo.stargazerCount > 0 ? (
                      <>
                        <Star size={12} aria-hidden="true" /> {repo.stargazerCount}
                      </>
                    ) : null}
                    {repo.forkCount > 0 ? (
                      <>
                        <GitFork size={12} aria-hidden="true" /> {repo.forkCount}
                      </>
                    ) : null}
                  </span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
