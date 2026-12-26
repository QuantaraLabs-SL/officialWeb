import Image from "next/image";
import { services, industries, projects } from "@/content/site";
import {
  CTA,
  TextLink,
  Section,
  SectionHeading,
  PageHero,
  Closing,
  FAQ,
  WorkflowComparison,
  ProjectCard,
  Stages,
} from "./Shared";
export function ServiceDetail({
  service: s,
}: {
  service: (typeof services)[number];
}) {
  return (
    <>
      <PageHero
        label={"Solutions / " + s.name}
        title={s.headline}
        description={s.description}
      />
      <Section>
        <div className="editorial-grid">
          <div>
            <span className="eyebrow">Common challenges</span>
            <h2>Signs your process is slowing the team down.</h2>
          </div>
          <div className="list-rows">
            {s.problems.map(([title, desc]) => (
              <div className="list-row" key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeading
          label="Illustrative process"
          title="A better way for work to move."
          description="These are example stages; the implementation depends on your current systems, rules and team."
        />
        <WorkflowComparison before={s.before} after={s.after} />
      </Section>
      <Section>
        <SectionHeading
          label="What we deliver"
          title="Practical, focused outcomes."
        />
        <div className="grid-3">
          {s.deliverables.map((d) => (
            <article key={d} className="report">
              <h3>{d}</h3>
              <p style={{ marginTop: 12 }}>
                Scoped to the requirements, users and operational needs of your
                business.
              </p>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="paper">
        <SectionHeading
          label="Our approach"
          title="From understanding to implementation."
        />
        <Stages />
        <TextLink href="/approach">Our approach</TextLink>
      </Section>
      <Section>
        <SectionHeading
          label="Related project"
          title="Explore a relevant example."
        />
        <div className="grid-2">
          <ProjectCard
            project={
              s.slug === "business-optimization"
                ? projects[1]
                : s.slug === "ai-automation"
                  ? projects[2]
                  : projects[0]
            }
          />
          <div>
            <h3>Start with the problem, not a technology.</h3>
            <p className="lead">
              Tell us how your business works today. We can discuss the next
              step without assuming you need a full software build.
            </p>
            <div className="actions">
              <CTA />
            </div>
          </div>
        </div>
      </Section>
      <FAQ items={s.faq} />
      <Closing />
    </>
  );
}
export function IndustryDetail({
  industry: i,
}: {
  industry: (typeof industries)[number];
}) {
  const project = projects.find((p) => p.slug === i.project)!;
  return (
    <>
      <section className="inner-hero">
        <div className="container grid-2">
          <div>
            <span className="eyebrow">Industries / {i.name}</span>
            <h1>{i.headline}</h1>
            <p className="lead">{i.description}</p>
            <div className="actions">
              <CTA />
            </div>
          </div>
          <Image
            className="hero-image"
            src={i.image}
            alt={i.alt}
            width={1200}
            height={800}
            sizes="(max-width:760px) 90vw, 45vw"
            priority
          />
        </div>
      </section>
      <Section>
        <div className="editorial-grid">
          <div>
            <span className="eyebrow">Common challenges</span>
            <h2>Where teams lose time and visibility.</h2>
            <p className="intro-copy">
              Recognize one of these issues? We can explore how your current
              systems work together.
            </p>
          </div>
          <div className="list-rows">
            {i.problems.map((p, j) => (
              <div className="list-row" key={p}>
                <h3>{p}</h3>
                <p>
                  {
                    [
                      "Information is scattered across different channels.",
                      "Manual handovers make coordination harder.",
                      "Repeated work and inconsistent records reduce visibility.",
                      "Teams need a clearer way to track operational progress.",
                    ][j]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeading
          label="Operational transformation"
          title="From disconnected tasks to a shared workflow."
          description="Illustrative future-state process. Exact integrations and controls depend on your business."
        />
        <WorkflowComparison before={i.problems} after={i.solutions} />
      </Section>
      <Section tone="paper">
        <SectionHeading
          label="Solutions"
          title="Connect what works. Build what is missing."
        />
        <div className="list-rows">
          {i.solutions.map((s, j) => (
            <div className="list-row" key={s}>
              <h3>{s}</h3>
              <TextLink
                href={"/solutions/" + services[j % services.length].slug}
              >
                Explore {services[j % services.length].name.toLowerCase()}
              </TextLink>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading label="Selected work" title="A practical example." />
        <div className="grid-2">
          <ProjectCard project={project} />
          <div>
            <h3>Designed around daily operations.</h3>
            <p className="lead">
              Start with a focused discussion about the part of your workflow
              that needs to improve.
            </p>
            <div className="actions">
              <CTA />
            </div>
          </div>
        </div>
      </Section>
      <Closing />
    </>
  );
}
