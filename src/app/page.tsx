import { ogImages, pageMetadata } from "@/lib/seo";
import { projects } from "@/content/site";
import WorkflowDiagram from "@/components/editorial/WorkflowDiagram";
import { InView } from "@/components/editorial/Motion";
import {
  CTA,
  TextLink,
  Section,
  SectionHeading,
  Closing,
  FAQ,
  ServicesList,
  IndustryCards,
  Stages,
  Report,
  Team,
  ProjectVisual,
  ProjectCard,
  WorkflowComparison,
} from "@/components/editorial/Shared";
export const metadata = {
  ...pageMetadata(
    "Business automation & custom software in Sri Lanka",
    "Quantara Labs helps growing businesses simplify operations, connect systems and develop custom software around their workflows.",
    "/",
    ogImages.home,
  ),
  title: {
    absolute:
      "Business automation & custom software in Sri Lanka | Quantara Labs",
  },
};
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              Sri Lanka & international
            </span>
            <h1>
              <span className="hero-line">Make your</span>{" "}
              <span className="hero-line">business</span>{" "}
              <span className="hero-line">work better.</span>
            </h1>
            <p className="lead">
              Business automation, connected systems and custom software built
              around the way you work.
            </p>
            <div className="actions">
              <CTA />
              <CTA href="/work" variant="secondary">
                Explore our work
              </CTA>
            </div>
          </div>
          <WorkflowDiagram />
        </div>
      </section>
      <Section>
        <div className="editorial-grid">
          <div>
            <h2>Growth exposes manual workarounds.</h2>
            <p className="intro-copy">
              Spreadsheets, chat threads and disconnected tools stop being
              enough once more people share the same work.
            </p>
            <TextLink href="/solutions">Explore how we help</TextLink>
          </div>
          <div className="list-rows">
            {[
              [
                "Orders scattered across WhatsApp and spreadsheets",
                "Staff copy messages into spreadsheets, risking delays, duplicate entries and stock discrepancies.",
                "/solutions/business-optimization",
                "Business optimization",
              ],
              [
                "Repetitive administrative work",
                "Skilled staff spend time re-entering invoices, chasing approvals and compiling reports.",
                "/solutions/ai-automation",
                "Workflow automation",
              ],
              [
                "Missed customer enquiries",
                "Leads slip through the cracks when there is no shared follow-up queue.",
                "/industries/service-businesses",
                "Service business systems",
              ],
              [
                "Disconnected business systems",
                "Billing, inventory and customer records sit in separate tools.",
                "/solutions/software-development",
                "Custom software",
              ],
            ].map(([title, desc, href, link]) => (
              <article className="list-row" key={title}>
                <h3>{title}</h3>
                <div>
                  <p>{desc}</p>
                  <TextLink href={href}>{link}</TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeading
          title="From fragmented handoffs to one visible workflow."
          description="An illustrative order-management path: the same work, with clearer intake, ownership and visibility."
        />
        <WorkflowComparison
          before={[
            "Enquiry arrives in a chat",
            "Details are re-typed into Excel",
            "Stock is checked manually",
            "Owner waits for daily totals",
          ]}
          after={[
            "Unified order intake",
            "Validated stock and team allocation",
            "Approved customer updates",
            "Shared operational dashboard",
          ]}
        />
      </Section>
      <Section>
        <SectionHeading
          title="Practical software built for real workflows."
          description="Independent projects, Quantara ventures and demonstrations, labelled by type and shown with working screenshots."
        />
        <InView className="work-editorial work-reveal">
          <article className="project-main">
            <ProjectVisual visual="scms" href="/work/scms" />
            <div>
              <div className="mono">{projects[0].status}</div>
              <h3>{projects[0].title}</h3>
              <p>{projects[0].description}</p>
              <TextLink href="/work/scms">Read system breakdown</TextLink>
            </div>
          </article>
          <div className="project-pair">
            {projects.slice(1, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <article className="project-invite">
            <ProjectVisual visual="wedding" href="/work/weddings" />
            <div>
              <div className="mono">{projects[3].status}</div>
              <h3>{projects[3].title}</h3>
              <p>{projects[3].description}</p>
              <div className="project-links">
                <TextLink href="/work/weddings">View project</TextLink>
              </div>
            </div>
          </article>
        </InView>
        <TextLink href="/work">All selected work</TextLink>
      </Section>
      <Section tone="paper">
        <SectionHeading
          title="Process, automation and software, used where each fits."
          description="We start with how the team works, then recommend the smallest useful change."
        />
        <ServicesList />
      </Section>
      <Section>
        <SectionHeading
          title="Built for operational businesses in Sri Lanka and abroad."
          description={<TextLink href="/industries">Explore industries</TextLink>}
        />
        <IndustryCards />
      </Section>
      <Section tone="paper">
        <SectionHeading
          title="Understand. Optimize. Automate. Build. Improve."
          description={
            <>
              <p>Fix the workflow before investing in new technology.</p>
              <TextLink href="/approach">See our full process</TextLink>
            </>
          }
        />
        <Stages />
      </Section>
      <Section>
        <div className="grid-2">
          <div>
            <h2>Start with a discovery call. Scope a diagnostic only if needed.</h2>
            <p className="lead">
              The discovery call is a free introductory conversation. The
              Business Diagnostic is a separately scoped review for teams that
              need a deeper operational assessment.
            </p>
            <div className="actions">
              <CTA />
              <CTA href="/diagnostic" variant="secondary">
                Explore Business Diagnostic
              </CTA>
            </div>
          </div>
          <Report />
        </div>
      </Section>
      <Section tone="paper">
        <div className="grid-2">
          <div>
            <h2>Meet the people behind your systems.</h2>
            <p className="lead">
              Quantara Labs is a founder-led Sri Lankan consultancy. You work
              directly with the people responsible for the operational and
              technical decisions.
            </p>
            <TextLink href="/about">About Quantara Labs</TextLink>
          </div>
          <Team compact />
        </div>
      </Section>
      <FAQ />
      <Closing />
    </>
  );
}
