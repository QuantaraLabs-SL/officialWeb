import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import {
  PageHero,
  Section,
  SectionHeading,
  ProjectVisual,
  ProjectCard,
  Closing,
  TextLink,
} from "@/components/editorial/Shared";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? pageMetadata(p.title, p.description, "/work/" + slug) : {};
}
export default async function Project({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero
        label={p.status}
        title={p.title}
        description={p.description}
        cta={false}
      />
      <Section>
        <div className="mono" style={{ marginBottom: 16 }}>
          {p.type}
        </div>
        <ProjectVisual visual={p.visual} />
      </Section>
      <Section tone="paper">
        <div className="editorial-grid">
          <div>
            <span className="eyebrow">Business context</span>
            <h2>The problem.</h2>
          </div>
          <p className="lead">{p.problem}</p>
        </div>
      </Section>
      <Section>
        <SectionHeading
          label="System capabilities"
          title="What the software is designed to do."
        />
        <div className="list-rows">
          {p.features.map((f) => (
            <div className="list-row" key={f}>
              <h3>{f}</h3>
              <p>Part of the project’s documented or demonstrated scope.</p>
            </div>
          ))}
        </div>
        {"url" in p && (
          <a
            href={p.url}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit project ↗
          </a>
        )}
        <p className="intro-copy">
          No client performance metrics are claimed. The interface shown is an
          illustrative representation, not a verified production screenshot.
        </p>
      </Section>
      <Section tone="paper">
        <SectionHeading title="Related work." />
        <div className="project-pair">
          {projects
            .filter((x) => x.slug !== p.slug)
            .slice(0, 2)
            .map((x) => (
              <ProjectCard key={x.slug} project={x} />
            ))}
        </div>
        <TextLink href="/work">All projects</TextLink>
      </Section>
      <Closing title="Explore a similar system for your business." />
    </>
  );
}
