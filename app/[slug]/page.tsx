import { notFound } from "next/navigation";
import { servicePages as records } from "../../lib/specialties";
import { servicePages, type Block } from "../../lib/copy";
import { absoluteUrl } from "../../lib/seo";
import { Breadcrumbs, StructuredData } from "../../components/StructuredData";
import { PageHero, Head, Eyebrow, Title, WorkGrid, ArticleRows, LinkRows, Faq, Closing } from "../../components/Blocks";
import Method from "../../components/Method";
import Visit from "../../components/Visit";

type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return records.map(({ slug }) => ({ slug }));
}
async function find(params: Params["params"]) {
  const { slug } = await params;
  const record = records.find((s) => s.slug === slug);
  const copy = servicePages.find((s) => s.slug === slug);
  return record && copy ? { record, copy } : notFound();
}
export async function generateMetadata({ params }: Params) {
  const { record, copy } = await find(params);
  return {
    title: record.name,
    description: copy.lede,
    alternates: { canonical: absoluteUrl("/" + copy.slug + "/") },
  };
}

function Section({ b, i }: { b: Block; i: number }) {
  switch (b.kind) {
    case "list":
      return (
        <section className="section tight twoCol">
          <div><Eyebrow>{b.label}</Eyebrow>{b.title && <Title text={b.title} />}</div>
          <ul className="rows">
            {b.items.map((x) => <li key={x}><strong>{x}</strong></li>)}
          </ul>
        </section>
      );
    case "groups":
      return (
        <section className="section tight">
          <Head title={b.title ?? b.label} />
          <div className={"groupGrid" + (b.groups.length === 3 ? " three" : "")}>
            {b.groups.map(([h, p], n) => (
              <div key={h}>
                <span className="mono"><span>{String(n + 1).padStart(2, "0")}</span></span>
                <div><h3>{h}</h3><p>{p}</p></div>
              </div>
            ))}
          </div>
        </section>
      );
    case "steps":
      return (
        <section className="method">
          <Head title={b.title ?? b.label} body={b.steps.map(([t]) => t).join(" — ")} />
          <Method steps={b.steps.map(([t, p]) => [t, p])} />
        </section>
      );
    case "statement":
      return (
        <section className={"panel section intro " + (i % 2 ? "sand" : "dark")}>
          <div className="left">{b.label !== b.title && <Eyebrow>{b.label}</Eyebrow>}</div>
          <div className="right" data-reveal>
            <Title text={b.title} />
            <p className="lede">{b.body}</p>
          </div>
        </section>
      );
    case "work":
      return (
        <section className="section tight">
          <Head eyebrow="Work" title={b.title ?? b.label} cta={b.cta} />
          <WorkGrid slugs={b.slugs} />
        </section>
      );
    case "links":
      return (
        <section className="section tight twoCol">
          <div><Eyebrow>{b.label}</Eyebrow>{b.title && <Title text={b.title} />}</div>
          <LinkRows links={b.links} />
        </section>
      );
    case "faq":
      return (
        <section className="section tight twoCol">
          <div><Title text={b.label} split /></div>
          <Faq items={b.items} />
        </section>
      );
    case "reading":
      return (
        <section className="section tight twoCol">
          <div><Eyebrow>{b.label}</Eyebrow></div>
          <ArticleRows slugs={b.slugs} />
        </section>
      );
    case "visit":
      return <Visit />;
  }
}

export default async function Service({ params }: Params) {
  const { record, copy } = await find(params);
  return (
    <>
      <Breadcrumbs items={[[record.name, "/" + copy.slug + "/"]]} />
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", name: record.name, description: copy.lede, url: absoluteUrl("/" + copy.slug + "/"), provider: { "@id": absoluteUrl("/#organization") } }} />
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        name={copy.name}
        cta={copy.cta}
        image={"/stills/" + copy.image + ".webp"}
        alt={copy.name + " portfolio still"}
        chip={copy.name}
      />
      {copy.blocks.map((b, i) => <Section b={b} i={i} key={i} />)}
      <Closing title={copy.closing.title} cta={copy.closing.cta} />
    </>
  );
}
