/**
 * components/project/mdx.tsx
 * The vocabulary a project write-up or lab note may use. Everything a writer
 * needs is a tag with plain string attributes: next-mdx-remote strips JavaScript
 * expressions from MDX by default, and these components never need one.
 *
 *   ## Heading                         numbered, linked from "On this page"
 *   <Takeaway>…</Takeaway>             the one sentence to remember, under a heading
 *   <Flow> <Node title note /> … </Flow>
 *   <FlowNotes> <Node … /> </FlowNotes>  side notes under a flow
 *   <Decisions> <Decision title="…">why</Decision> </Decisions>
 *   <BeforeAfter> <Before> <Item label="…">…</Item> </Before> <After>…</After> </BeforeAfter>
 *   <Deep> <Topic title="…">…</Topic> </Deep>   detail that stays folded
 *   <Callout label="Limit">…</Callout>
 *   <Figure src alt width height />
 *   <Pair> <Figure … /> <Figure … /> </Pair>   two screens side by side
 *   <Demo src poster width height duration label />
 *   <Source href="…">file name</Source>   where a measured number comes from
 */
import { Children, isValidElement } from "react";
import type { ReactElement, ReactNode } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import InView from "@/components/ui/InView";
import VideoPlayer from "@/components/project/VideoPlayer";
import { slugify } from "@/lib/content";

/** Flattens React children to their text, for heading ids. */
function textOf(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function elements(children: ReactNode): ReactElement[] {
  return Children.toArray(children).filter((child): child is ReactElement => isValidElement(child));
}

function H2({ children }: { children?: ReactNode }) {
  return <h2 id={slugify(textOf(children))}>{children}</h2>;
}

function Table(props: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  );
}

function Takeaway({ children }: { children?: ReactNode }) {
  return <p className="takeaway">{children}</p>;
}

/* ── Flow diagram ─────────────────────────────────────────────────────────── */

interface NodeProps {
  title: string;
  note?: string;
  accent?: boolean;
  warn?: boolean;
}

const nodeClass = ({ accent, warn }: NodeProps) =>
  accent ? "node node--accent" : warn ? "node node--warn" : "node";

/** A box in a diagram. Inside <Flow> it is a step; inside <FlowNotes> it is a side note. */
function FlowNode(props: NodeProps) {
  return (
    <div className={nodeClass(props)}>
      <b>{props.title}</b>
      {props.note ? <span>{props.note}</span> : null}
    </div>
  );
}

/** Steps left to right, joined by lines. A dot runs along each line once when the diagram is seen. */
function Flow({ children }: { children?: ReactNode }) {
  const all = elements(children);
  const steps = all.filter((child) => child.type === FlowNode) as ReactElement<NodeProps>[];
  const rest = all.filter((child) => child.type !== FlowNode);
  return (
    <InView className="flow">
      <ol className="flow__row">
        {steps.map((step, index) => (
          <li key={index} className={nodeClass(step.props)} style={{ "--n": index } as React.CSSProperties}>
            <b>{step.props.title}</b>
            {step.props.note ? <span>{step.props.note}</span> : null}
          </li>
        ))}
      </ol>
      {rest}
    </InView>
  );
}

function FlowNotes({ children }: { children?: ReactNode }) {
  return <div className="flow__notes">{children}</div>;
}

/* ── Decisions ────────────────────────────────────────────────────────────── */

function Decisions({ children }: { children?: ReactNode }) {
  return <div className="decisions">{children}</div>;
}

function Decision({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="decision">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

/* ── Before and after ─────────────────────────────────────────────────────── */

function BeforeAfter({ children }: { children?: ReactNode }) {
  return <div className="ba">{children}</div>;
}

function Column({ label, tone, children }: { label: string; tone: "done" | "live"; children?: ReactNode }) {
  return (
    <div className="ba__col">
      <p className="label">
        <i className={tone === "live" ? "dot" : "dot dot--done"} aria-hidden="true" />
        {label}
      </p>
      <dl>{children}</dl>
    </div>
  );
}

function Before({ label = "Before", children }: { label?: string; children?: ReactNode }) {
  return (
    <Column label={label} tone="done">
      {children}
    </Column>
  );
}

function After({ label = "After", children }: { label?: string; children?: ReactNode }) {
  return (
    <Column label={label} tone="live">
      {children}
    </Column>
  );
}

function Item({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/* ── Folded detail ────────────────────────────────────────────────────────── */

function Deep({ children }: { children?: ReactNode }) {
  return <div className="deep">{children}</div>;
}

function Topic({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <details>
      <summary>
        {title}
        <Plus aria-hidden="true" />
      </summary>
      <div className="deep__body">{children}</div>
    </details>
  );
}

/* ── Callout, figure, demo, source ────────────────────────────────────────── */

function Callout({ label = "Note", tone, children }: { label?: string; tone?: "warn"; children?: ReactNode }) {
  return (
    <aside className={tone === "warn" ? "callout callout--warn" : "callout"}>
      <span className="label">{label}</span>
      <div>{children}</div>
    </aside>
  );
}

function Figure({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: string | number;
  height: string | number;
}) {
  return (
    <figure style={Number(height) > Number(width) ? { maxWidth: 380 } : undefined}>
      <Image
        src={src}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        sizes="(max-width: 1020px) 100vw, 900px"
      />
    </figure>
  );
}

/** Two screens of the same moment, side by side; stacked on a phone. */
function Pair({ children }: { children?: ReactNode }) {
  return <div className="pair">{children}</div>;
}

function Demo({
  src,
  poster,
  width,
  height,
  duration,
  label,
}: {
  src: string;
  poster: string;
  width: string | number;
  height: string | number;
  duration: string;
  label: string;
}) {
  return (
    <VideoPlayer
      src={src}
      poster={poster}
      width={Number(width)}
      height={Number(height)}
      duration={duration}
      label={label}
    />
  );
}

function Source({ href, children }: { href: string; children?: ReactNode }) {
  return (
    <a className="evidence evidence--measured" href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export const mdxComponents = {
  h2: H2,
  table: Table,
  Takeaway,
  Flow,
  Node: FlowNode,
  FlowNotes,
  Decisions,
  Decision,
  BeforeAfter,
  Before,
  After,
  Item,
  Deep,
  Topic,
  Callout,
  Figure,
  Pair,
  Demo,
  Source,
};
