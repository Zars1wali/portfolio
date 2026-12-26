import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Arrow from "@/components/ui/Arrow";
import Page from "@/components/site/Page";
import { mdxComponents } from "@/components/project/mdx";
import { getLabContent, getLabSlugs } from "@/lib/content";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getLabSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { meta } = getLabContent(slug);
    return {
      title: meta.title,
      description: meta.summary,
      alternates: { canonical: `/lab/${slug}` },
      openGraph: { type: "article", title: meta.title, description: meta.summary },
    };
  } catch {
    return { title: "Note not found" };
  }
}

export default async function LabNotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let meta, content;
  try {
    ({ meta, content } = getLabContent(slug));
  } catch {
    notFound();
  }

  return (
    <Page>
      <article className="wrap" style={{ paddingBottom: "clamp(64px, 10vh, 112px)" }}>
        <header className="page-head">
          <Link className="back label" href="/lab">
            <Arrow dir="left" />
            Lab
          </Link>
          <div className="case__meta">
            <span className="chip">{meta.year}</span>
            {meta.wip ? (
              <span className="chip">
                <i className="dot dot--building" aria-hidden="true" />
                In progress
              </span>
            ) : null}
          </div>
          <h1 className="display">{meta.title}</h1>
          <p className="lead lead--xl">{meta.summary}</p>
        </header>
        <div className="prose">
          <MDXRemote
            source={content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            components={mdxComponents}
          />
        </div>
      </article>
    </Page>
  );
}
