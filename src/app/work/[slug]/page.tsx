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
  LiveProjectLink,
  projectUrl,
} from "@/components/editorial/Shared";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? pageMetadata(p.title, p.description, "/work/" + slug, {
        url: p.image,
        alt: p.imageAlt,
      })
    : {};
}
export default async function Project({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const liveUrl = projectUrl(p);
  const caseStudy = "caseStudy" in p ? p.caseStudy : undefined;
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
        <ProjectVisual visual={p.visual} href={liveUrl} />
        {liveUrl && (
          <div className="project-links">
            <LiveProjectLink href={liveUrl}>Visit live site</LiveProjectLink>
          </div>
        )}
        <p className="intro-copy">{p.classification}</p>
      </Section>
      {caseStudy ? (
        <>
          <Section tone="paper">
            <div className="editorial-grid">
              <div>
                <h2>Project overview.</h2>
              </div>
              <p className="lead">{caseStudy.overview}</p>
            </div>
          </Section>
          <Section>
            <div className="editorial-grid">
              <div>
                <h2>Target audience.</h2>
              </div>
              <p className="lead">{caseStudy.audience}</p>
            </div>
          </Section>
          <Section tone="paper">
            <div className="editorial-grid">
              <div>
                <h2>Business problem.</h2>
              </div>
              <p className="lead">{caseStudy.problem}</p>
            </div>
          </Section>
          <Section>
            <div className="editorial-grid">
              <div>
                <h2>Digital solution.</h2>
              </div>
              <p className="lead">{caseStudy.solution}</p>
            </div>
          </Section>
          <Section tone="paper">
            <SectionHeading title="Student enquiry experience." />
            <div className="list-rows">
              {caseStudy.enquiry.map((step) => (
                <div className="list-row" key={step}>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </Section>
          <Section>
            <SectionHeading title="Supporting administration." />
            <div className="list-rows">
              {caseStudy.administration.map((item) => (
                <div className="list-row" key={item}>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </Section>
          <Section tone="paper">
            <SectionHeading title="Technology and implementation." />
            <div className="list-rows">
              {caseStudy.technology.map((item) => (
                <div className="list-row" key={item}>
                  <p>{item}</p>
                </div>
              ))}
            </div>
            <p className="intro-copy">{caseStudy.integrity}</p>
            {liveUrl && (
              <div className="project-links">
                <LiveProjectLink href={liveUrl}>Visit live site</LiveProjectLink>
              </div>
            )}
          </Section>
        </>
      ) : (
        <>
          <Section tone="paper">
            <div className="editorial-grid">
              <div>
                <h2>The problem.</h2>
              </div>
              <p className="lead">{p.problem}</p>
            </div>
          </Section>
          <Section>
            <SectionHeading title="What the software is designed to do." />
            <div className="list-rows">
              {p.features.map((f) => (
                <div className="list-row" key={f}>
                  <h3>{f}</h3>
                  <p>Shown or documented in this project’s working scope.</p>
                </div>
              ))}
            </div>
            {liveUrl && <LiveProjectLink href={liveUrl} />}
            <p className="intro-copy">
              No client performance metrics are claimed. The screenshot shows
              the working software for this project.
            </p>
          </Section>
        </>
      )}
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
