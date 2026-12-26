import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckSquare } from "lucide-react";
import { type ReactNode } from "react";
import {
  commonFaq,
  industries,
  projects,
  services,
  stages,
  team,
} from "@/content/site";
export function CTA({
  href = "/contact",
  children = "Book a discovery call",
  variant = "primary",
}: {
  href?: string;
  children?: ReactNode;
  variant?: "primary" | "secondary" | "amber";
}) {
  return (
    <Link className={"cta " + variant} href={href}>
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}
export function Section({
  children,
  tone = "white",
  id,
}: {
  children: ReactNode;
  tone?: "white" | "paper" | "dark";
  id?: string;
}) {
  return (
    <section id={id} className={"section section-" + tone}>
      <div className="container">{children}</div>
    </section>
  );
}
export function SectionHeading({
  label,
  title,
  description,
}: {
  label?: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <div className="split-header">
      <div>
        {label && <span className="eyebrow">{label}</span>}
        <h2>{title}</h2>
      </div>
      {description && (
        <div>
          {typeof description === "string" ? <p>{description}</p> : description}
        </div>
      )}
    </div>
  );
}
export function PageHero({
  label,
  title,
  description,
  visual,
  cta = true,
}: {
  label: string;
  title: string;
  description: string;
  visual?: ReactNode;
  cta?: boolean;
}) {
  return (
    <section className="inner-hero">
      <div
        className={"container inner-hero-grid " + (visual ? "" : "no-visual")}
      >
        <div>
          <span className="eyebrow">{label}</span>
          <h1>{title}</h1>
        </div>
        <div>
          {visual || (
            <>
              <p className="lead">{description}</p>
              {cta && (
                <div className="actions">
                  <CTA />
                </div>
              )}
            </>
          )}
          {visual && (
            <>
              <p className="lead">{description}</p>
              {cta && (
                <div className="actions">
                  <CTA />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
export function Closing({
  title = "Ready to untangle your daily operations?",
  description = "Tell us about the workflow that is holding your business back. We’ll start with a free introductory discovery call.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Section tone="dark">
      <div className="closing">
        <div>
          <span className="eyebrow">Start with a conversation</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <CTA variant="amber" />
      </div>
    </Section>
  );
}
export function FAQ({
  items = commonFaq,
}: {
  items?: readonly (readonly [string, string])[];
}) {
  return (
    <Section>
      <div className="editorial-grid">
        <div>
          <span className="eyebrow">Frequently asked questions</span>
          <h2>Clear answers before we talk.</h2>
        </div>
        <div className="faq-list">
          {items.map(([q, a], i) => (
            <details key={q} open={i === 0 || undefined}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
export function ServicesList() {
  return (
    <div>
      {services.map((s) => (
        <article key={s.slug} className="service-row">
          <div>
            <span className="eyebrow">{s.label}</span>
            <h3>
              <Link href={"/solutions/" + s.slug}>{s.name}</Link>
            </h3>
          </div>
          <div>
            <p>{s.short}</p>
            <TextLink href={"/solutions/" + s.slug}>Explore solution</TextLink>
          </div>
          <div className="deliverables">
            <span className="mono">Key deliverables</span>
            <ul>
              {s.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
export function IndustryCards() {
  return (
    <div className="grid-3">
      {industries.map((i) => (
        <article key={i.slug} className="industry-card">
          <Link href={"/industries/" + i.slug}>
            <Image
              src={i.image}
              alt={i.alt}
              width={900}
              height={600}
              sizes="(max-width: 760px) 90vw, 30vw"
            />
          </Link>
          <div className="mono">{i.label}</div>
          <h3>
            <Link href={"/industries/" + i.slug}>{i.name}</Link>
          </h3>
          <p>{i.short}</p>
          <TextLink href={"/industries/" + i.slug}>Explore industry</TextLink>
        </article>
      ))}
    </div>
  );
}
export function Stages({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="stages">
      {stages.map((s, i) => (
        <article key={s.name} className="stage">
          <span className="mono">0{i + 1}</span>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
          {detailed && (
            <p style={{ marginTop: 12 }}>
              <strong style={{ color: "var(--color-ink)" }}>Output:</strong>{" "}
              {s.output}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
export function Report() {
  return (
    <div className="report">
      <div className="mono">
        What a diagnostic can cover · Separately scoped
      </div>
      <ul>
        {[
          "Current workflow and tool inventory",
          "Operational bottlenecks and manual effort",
          "Integration and automation opportunities",
          "Prioritized implementation roadmap",
        ].map((x) => (
          <li key={x}>
            <CheckSquare size={17} aria-hidden="true" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}
export function Team({ compact = false }: { compact?: boolean }) {
  const selected = compact ? team.slice(0, 2) : team;
  return (
    <div className={compact ? "grid-2" : "team-grid"}>
      {selected.map((t) => (
        <article className="team-person" key={t.name}>
          <Image
            src={t.image}
            alt={t.name}
            width={600}
            height={720}
            sizes="(max-width:760px) 45vw, 24vw"
          />
          <h3>{t.name}</h3>
          <div className="mono">{t.role}</div>
          {!compact && <p>{t.description}</p>}
        </article>
      ))}
    </div>
  );
}
const mockData = {
  scms: {
    name: "Service center",
    nav: ["Overview", "Point of sale", "Inventory", "Customers"],
    headline: "Daily operations",
    metrics: [
      ["Sales", "Overview"],
      ["Inventory", "Stock"],
      ["Leads", "Follow-up"],
    ],
    rows: [
      ["Retail sale", "Invoice"],
      ["Stock item", "Inventory"],
      ["Customer enquiry", "Follow-up"],
    ],
  },
  booking: {
    name: "Salon booking",
    nav: ["Calendar", "Bookings", "Staff", "Customers"],
    headline: "Upcoming appointments",
    metrics: [
      ["Bookings", "Calendar"],
      ["Team", "Assignments"],
      ["Owner", "Overview"],
    ],
    rows: [
      ["Hair appointment", "Confirmed"],
      ["Beauty service", "Assigned"],
      ["New booking", "Pending"],
    ],
  },
  mento: {
    name: "Mento",
    nav: ["Overview", "Enquiries", "Notes", "Settings"],
    headline: "Enquiry dashboard",
    metrics: [
      ["New enquiries", "Review"],
      ["In progress", "Active"],
      ["Follow-ups", "Track"],
    ],
    rows: [
      ["New enquiry", "New"],
      ["Student consultation", "Contacted"],
      ["Support request", "Review"],
    ],
  },
  wedding: {
    name: "Digital invitations",
    nav: ["Invitation", "Event", "RSVP"],
    headline: "Guest responses",
    metrics: [
      ["Event", "Details"],
      ["Guests", "RSVP"],
      ["Responses", "Review"],
    ],
    rows: [
      ["Invitation", "Online"],
      ["Event details", "Available"],
      ["Guest response", "Received"],
    ],
  },
} as const;
export function ProjectVisual({ visual }: { visual: keyof typeof mockData }) {
  const d = mockData[visual];
  return (
    <div
      className="project-visual"
      aria-label={"Illustrative preview of " + d.name}
    >
      <div className="preview-label">
        <span>{d.name}</span>
        <span>Illustrative UI</span>
      </div>
      <div className="mock-window">
        <div className="mock-side">
          <b>{d.name}</b>
          {d.nav.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="mock-main">
          <h4>{d.headline}</h4>
          <div className="mock-stats">
            {d.metrics.map(([l, v]) => (
              <div key={l}>
                {l}
                <strong>{v}</strong>
              </div>
            ))}
          </div>
          <div className="mock-table">
            {d.rows.map(([a, b]) => (
              <div key={a}>
                <span>{a}</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="preview-note">
        Illustrative interface, not a production screenshot.
      </p>
    </div>
  );
}
export function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <article className="project-card">
      <Link href={"/work/" + project.slug}>
        <ProjectVisual visual={project.visual} />
      </Link>
      <div className="mono">{project.status}</div>
      <h3>
        <Link href={"/work/" + project.slug}>{project.title}</Link>
      </h3>
      <p>{project.description}</p>
      <TextLink href={"/work/" + project.slug}>View project</TextLink>
    </article>
  );
}
export function WorkflowComparison({
  before,
  after,
}: {
  before: readonly string[];
  after: readonly string[];
}) {
  return (
    <div className="workflow-panels">
      {[
        ["Before · Manual & fragmented", before],
        ["After · Coordinated & visible", after],
      ].map(([heading, steps], i) => (
        <div
          className={"workflow-panel " + (i ? "after" : "")}
          key={String(heading)}
        >
          <h3>{heading as string}</h3>
          <ol className="workflow-list">
            {(steps as readonly string[]).map((x, j) => (
              <li key={x}>
                <span>0{j + 1}</span>
                <b>{x}</b>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
