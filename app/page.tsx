import Hero from "@/components/home/Hero";
import { Close, Experience, Rules, Skills, Work } from "@/components/home/Sections";
import Page from "@/components/site/Page";
import { getAllProjects } from "@/lib/content";

export default function HomePage() {
  const all = getAllProjects();
  const featured = all.filter((project) => project.featured).slice(0, 4);
  const titles = Object.fromEntries(all.map((project) => [project.slug, project.title]));

  return (
    <Page>
      <Hero proof={featured} />
      <Work projects={featured} total={all.length} />
      <Experience titles={titles} />
      <Skills titles={titles} />
      <Rules titles={titles} />
      <Close />
    </Page>
  );
}
