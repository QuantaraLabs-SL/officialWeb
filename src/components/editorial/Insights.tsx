import Image from "next/image";
import { articles } from "@/content/articles";
import { PageHero, Section, Closing, TextLink } from "./Shared";
export function InsightsIndex() {
  const [featured, ...rest] = articles;
  return (
    <>
      <PageHero
        label="Quantara Insights"
        title="Practical thinking on business operations, automation and software."
        description="For business owners and operations managers who want clearer workflows and better technology decisions."
        cta={false}
      />
      <Section>
        <div className="grid-2">
          <Image
            className="hero-image"
            src="/images/editorial/retail.webp"
            alt="Warehouse inventory operations"
            width={1050}
            height={700}
          />
          <div>
            <span className="eyebrow">{featured.category}</span>
            <h2>{featured.title}</h2>
            <p className="lead">{featured.summary}</p>
            <TextLink href={"/insights/" + featured.slug}>
              Read article
            </TextLink>
          </div>
        </div>
      </Section>
      <Section tone="paper">
        <div className="list-rows">
          {rest.map((a) => (
            <article className="list-row" key={a.slug}>
              <div>
                <span className="eyebrow">{a.category}</span>
                <h3>{a.title}</h3>
              </div>
              <div>
                <p>{a.summary}</p>
                <TextLink href={"/insights/" + a.slug}>Read article</TextLink>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Closing title="Want to talk through a specific operational challenge?" />
    </>
  );
}
export function Article({
  article: a,
}: {
  article: (typeof articles)[number];
}) {
  return (
    <>
      <PageHero
        label={"Insights / " + a.category}
        title={a.title}
        description={a.summary}
        cta={false}
      />
      <Section>
        <article className="prose" style={{ margin: "0 auto" }}>
          <div className="mono">Quantara Labs · Business guide</div>
          {a.sections.map(([title, body]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
          <div style={{ marginTop: 30 }}>
            <TextLink href="/solutions">Explore our solutions</TextLink>
            <br />
            <TextLink href="/insights">All insights</TextLink>
          </div>
        </article>
      </Section>
      <Closing title="Discuss your own business workflow." />
    </>
  );
}
