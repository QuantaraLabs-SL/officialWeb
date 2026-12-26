import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckSquare } from "lucide-react";
import { type CSSProperties, type ReactNode } from "react";
import {
  commonFaq,
  industries,
  projects,
  services,
  stages,
  team,
} from "@/content/site";
import { InView } from "@/components/editorial/Motion";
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
    <InView className="stages">
      {stages.map((s, i) => (
        <article
          key={s.name}
          className="stage"
          style={{ "--stage-index": i } as CSSProperties}
        >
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
    </InView>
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
const projectShots = {
  scms: {
    src: "/images/work/scms.png",
    alt: "SCMS inventory screen showing stock items, quantities and low-stock status",
  },
  booking: {
    src: "/images/work/blux.png",
    alt: "B’LUX salon owner appointments screen with bookings, assigned staff and payment status",
  },
  mento: {
    src: "/images/work/mento.png",
    alt: "Mento academic tutoring homepage for Sri Lankan students studying in Australia",
  },
  wedding: {
    src: "/images/work/weddings.png",
    alt: "Digital wedding invitation for Thathsarani and Dineth",
  },
} as const;
export function projectUrl(project: (typeof projects)[number]) {
  return "url" in project ? project.url : undefined;
}
export function LiveProjectLink({
  href,
  children = "Visit live site",
}: {
  href: string;
  children?: ReactNode;
}) {
  return (
    <a
      className="text-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowRight size={15} aria-hidden="true" />
    </a>
  );
}
export function ProjectVisual({
  visual,
  href,
}: {
  visual: keyof typeof projectShots;
  href?: string;
}) {
  const shot = projectShots[visual];
  const image = (
    <div className="project-visual" data-visual={visual}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={1440}
        height={900}
        sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 58vw"
      />
    </div>
  );
  if (!href) return image;
  if (href.startsWith("/")) {
    return (
      <Link className="project-visual-link" href={href}>
        {image}
      </Link>
    );
  }
  return (
    <a
      className="project-visual-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {image}
    </a>
  );
}
export function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const liveUrl = projectUrl(project);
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
      <div className="project-links">
        <TextLink href={"/work/" + project.slug}>View project</TextLink>
        {liveUrl && <LiveProjectLink href={liveUrl} />}
      </div>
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
    <InView className="workflow-panels">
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
              <li
                key={x}
                style={{ "--step-index": j } as CSSProperties}
              >
                <span>0{j + 1}</span>
                <b>{x}</b>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </InView>
  );
}
