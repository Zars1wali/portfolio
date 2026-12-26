/**
 * lib/content.ts
 * Reads project write-ups and lab notes from /content.
 * gray-matter parses the frontmatter; the body goes to next-mdx-remote.
 *
 * Project frontmatter (a superset of the schema in AGENTS.md):
 *
 *   title, summary, stack[], role, links{repo, live}, year, featured   base schema
 *   tagline      one line, 12 words at most: cards, the nav panel, index rows
 *   category     AI systems | Data and ML | Backend | Full-stack | Systems | Coursework
 *   status       short state a visitor can check: "In pilot", "Research phase"
 *   tone         live | building | done: the colour of the status dot
 *   period       display string when a single year is not enough
 *   context      who it was for
 *   stackGroups  [{ label, items[] }] for the case-study header
 *   glance       { problem, built, role, result }: the four cells under the title
 *   metrics      [{ value, label, note?, kind?, source?, sourceLabel? }]
 *                kind says where a number comes from:
 *                  measured  a benchmark, test run or log that exists
 *                  design    a parameter of the system, read from its code
 *                  reported  the owner's own figure, with no public artefact
 *   cover, coverAlt, coverKind   the picture on cards: a real screen of the product
 *   diagram      for a card with no screenshot: steps as "Title|note", the last one accented
 *   video        { src, poster, duration, width, height, label }
 *   order        lower numbers first
 */

import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentRoot = path.join(process.cwd(), "content");

/* ─── Types ──────────────────────────────────────────────────────────────── */

export type Tone = "live" | "building" | "done";
export type Evidence = "measured" | "design" | "reported";

export interface ProjectMetric {
  value: string;
  label: string;
  note?: string;
  kind?: Evidence;
  /** Link to the file or page that backs a measured number. */
  source?: string;
  sourceLabel?: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface ProjectVideo {
  src: string;
  poster: string;
  duration: string;
  width: number;
  height: number;
  label: string;
}

export interface ProjectMeta {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  status: string;
  tone: Tone;
  year: number;
  period?: string;
  role: string;
  context?: string;
  stack: string[];
  stackGroups?: StackGroup[];
  links?: {
    repo?: string;
    live?: string;
    docs?: string;
    post?: string;
  };
  featured: boolean;
  order?: number;
  glance?: {
    problem: string;
    built: string;
    role: string;
    result: string;
  };
  metrics?: ProjectMetric[];
  cover?: string;
  coverAlt?: string;
  coverKind?: "screen" | "phone";
  /** For a card with no screenshot: steps of a small diagram, each "Title|note". */
  diagram?: string[];
  video?: ProjectVideo;
  /** true = the body is still a TODO; the page says so instead of inventing copy. */
  wip?: boolean;
}

export interface LabMeta {
  slug: string;
  title: string;
  summary: string;
  stack?: string[];
  year: number;
  featured?: boolean;
  wip?: boolean;
}

export interface Heading {
  id: string;
  text: string;
}

/* ─── Helpers ────────────────────────────────────────────────────────────── */

/** The id given to a heading. The MDX h2 component and the contents list both use it. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Second-level headings of an MDX body, for the "On this page" list. */
export function getHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;
  for (const line of content.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^##\s+(.+?)\s*$/.exec(line);
    if (match) {
      const text = match[1].replace(/[*_`]/g, "");
      headings.push({ id: slugify(text), text });
    }
  }
  return headings;
}

function listFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

function readFrontmatter<T>(dir: string, file: string): T & { slug: string } {
  const slug = file.replace(/\.(mdx|md)$/, "");
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data } = matter(raw);
  return { slug, ...(data as T) };
}

function readContent<T>(
  dir: string,
  slug: string
): { meta: T & { slug: string }; content: string } {
  // Slugs come from the URL: accept only names that can be a file in this folder.
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
    throw new Error(`Content not found: ${slug}`);
  }
  for (const ext of [".mdx", ".md"]) {
    const file = path.join(/*turbopackIgnore: true*/ dir, `${slug}${ext}`);
    if (fs.existsSync(/*turbopackIgnore: true*/ file)) {
      const raw = fs.readFileSync(/*turbopackIgnore: true*/ file, "utf8");
      const { data, content } = matter(raw);
      return { meta: { slug, ...(data as T) }, content };
    }
  }
  throw new Error(`Content not found: ${slug}`);
}

/* ─── Projects ───────────────────────────────────────────────────────────── */

const projectsDir = path.join(contentRoot, "projects");

export function getAllProjects(): ProjectMeta[] {
  return listFiles(projectsDir)
    .map((f) => readFrontmatter<ProjectMeta>(projectsDir, f))
    .sort((a, b) => {
      if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
      if (a.order !== undefined) return -1;
      if (b.order !== undefined) return 1;
      return (b.year ?? 0) - (a.year ?? 0);
    });
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectSlugs(): string[] {
  return listFiles(projectsDir).map((f) => f.replace(/\.(mdx|md)$/, ""));
}

export function getProjectContent(slug: string): { meta: ProjectMeta; content: string } {
  return readContent<ProjectMeta>(projectsDir, slug);
}

/** The project shown as "Next" at the foot of a case study: the following one, wrapping round. */
export function getNextProject(slug: string): ProjectMeta | null {
  const all = getAllProjects();
  const index = all.findIndex((p) => p.slug === slug);
  if (index < 0 || all.length < 2) return null;
  return all[(index + 1) % all.length];
}

/* ─── Lab ────────────────────────────────────────────────────────────────── */

const labDir = path.join(contentRoot, "lab");

export function getAllLab(): LabMeta[] {
  return listFiles(labDir)
    .map((f) => readFrontmatter<LabMeta>(labDir, f))
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}

export function getLabSlugs(): string[] {
  return listFiles(labDir).map((f) => f.replace(/\.(mdx|md)$/, ""));
}

export function getLabContent(slug: string): { meta: LabMeta; content: string } {
  return readContent<LabMeta>(labDir, slug);
}
