import { pageMetadata } from "@/lib/seo";
import { projects } from "@/content/site";
import WorkflowDiagram from "@/components/editorial/WorkflowDiagram";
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
          <div>
            <span className="eyebrow hero-eyebrow">
              Sri Lanka & international
            </span>
            <h1>Make your business work better.</h1>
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
            <span className="eyebrow">Where operations break</span>
            <h2>Growth exposes manual workarounds.</h2>
            <p className="intro-copy">
              Growing businesses often outgrow the spreadsheets, chat threads
              and disconnected tools that got them started.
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
          label="Operational transformation"
          title="From fragmented manual handoffs to one visible workflow."
          description="Replace repetitive handovers with clear, trackable steps. This is an illustrative order-management workflow."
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
          label="Selected work & demonstrations"
          title="Practical software built for real workflows."
          description="Explore independent projects, internal ventures and demonstrations. Illustrative visuals show the concepts; verified screenshots can be added."
        />
        <div className="project-main">
          <ProjectVisual visual="scms" />
          <div>
            <span className="eyebrow">{projects[0].status}</span>
            <h3>{projects[0].title}</h3>
            <p>{projects[0].description}</p>
            <TextLink href="/work/scms">Read system breakdown</TextLink>
          </div>
        </div>
        <div className="project-pair">
          {projects.slice(1, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <TextLink href="/work">All selected work</TextLink>
      </Section>
      <Section tone="paper">
        <SectionHeading
          label="Capabilities"
          title="Systems engineering tailored to how your team operates."
          description="We combine process design, practical automation and custom software where each genuinely makes sense."
        />
        <ServicesList />
      </Section>
      <Section>
        <SectionHeading
          label="Who we serve"
          title="Built for operational businesses in Sri Lanka and abroad."
          description={
            <TextLink href="/industries">Explore industries</TextLink>
          }
        />
        <IndustryCards />
      </Section>
      <Section tone="paper">
        <SectionHeading
          label="Our approach"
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
            <span className="eyebrow">Discovery & Business Diagnostic</span>
            <h2>We understand your business before recommending technology.</h2>
            <p className="lead">
              Start with a free discovery call. If deeper operational analysis
              is needed, we’ll agree a separate diagnostic engagement.
            </p>
            <div className="actions">
              <CTA />
              <TextLink href="/diagnostic">
                Explore Business Diagnostic
              </TextLink>
            </div>
          </div>
          <Report />
        </div>
      </Section>
      <Section tone="paper">
        <div className="grid-2">
          <div>
            <span className="eyebrow">Founder-led consultancy</span>
            <h2>Meet the people behind your systems.</h2>
            <p className="lead">
              Quantara Labs is a Sri Lankan technology consultancy built around
              business operations, practical engineering and direct
              collaboration.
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
