import { sitePath } from "../lib/site";
import { projects } from "../lib/content";
import { homeZ as z, emerging, home } from "../lib/copy";
import { Btn, Title, Eyebrow, Head, WorkCard, ArticleCards, Faq, Closing } from "../components/Blocks";
import Clients from "../components/Clients";
import ServiceSwitcher from "../components/ServiceSwitcher";
import Voices from "../components/Voices";
import { StructuredData } from "../components/StructuredData";

export const metadata = {
  title: { absolute: "Morph — Creative thinking. Real-world impact." },
  description: z.lede,
  alternates: { canonical: "/" },
};

// Section heading with something on the right, as in the reference layout.
function HeadRow({ eyebrow, title, aside }: { eyebrow: string; title: string; aside?: React.ReactNode }) {
  return (
    <div className="headRow">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Title text={title} className="h1" split />
      </div>
      {aside}
    </div>
  );
}

const techHref = (name: string) => emerging.items.find(([n]) => n === name)?.[2] ?? "/emerging-technologies/";

export default function Home() {
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: z.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <section className="hero">
        <video className="heroBg" src={sitePath("/films/morph-showreel.mp4")} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" poster={sitePath("/stills/entrance.webp")} />
        <div className="heroTop">
          <span className="heroKicker">{z.kicker}</span>
          <Title text={z.title} as="h1" className="display" split />
        </div>
        <div className="heroFoot">
          <div className="heroLede">
            <p>{z.lede}</p>
          </div>
          <ul className="heroList">
            {z.row.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </section>

      <section className="section about2">
        <div className="left">
          <Eyebrow>{z.about.label}</Eyebrow>
          <Title text={z.about.title} className="h2" split />
        </div>
        <div className="right" data-reveal>
          <p className="statement">
            {z.about.body} <span className="hl">{z.about.more}</span>
          </p>
          <dl className="stats">
            {z.about.stats.map(([n, l]) => (
              <div key={l}>
                <dd data-count>{n}</dd>
                <dt>{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="partners">
        <Head eyebrow={z.clients.label} title={z.clients.title} body={z.clients.body} />
        <Clients />
      </section>

      <section className="section">
        <Head eyebrow={z.portfolio.label} title={z.portfolio.title} body={z.portfolio.body} />
        <div className="cards">
          {z.portfolio.items.map(([slug, name, category], i) => {
            const p = projects.find((x) => x.slug === slug)!;
            const card = <WorkCard key={slug} p={p} title={name} category={category} wide={i === 0} />;
            return i === 0 ? <div className="wide" key={slug}>{card}</div> : card;
          })}
        </div>
        <div className="center"><Btn href={z.portfolio.cta[1]}>{z.portfolio.cta[0]}</Btn></div>
      </section>

      <section className="panel dark section">
        <HeadRow eyebrow={z.services.label} title={z.services.title} aside={<span className="bigNum">({String(z.services.items.length).padStart(2, "0")})</span>} />
        <ServiceSwitcher />
        <div className="center"><Btn href={z.services.cta[1]} tone="light">{z.services.cta[0]}</Btn></div>
      </section>

      <section className="section">
        <HeadRow eyebrow={z.engagement.label} title={z.engagement.title} aside={<Btn href={z.engagement.cta[1]}>{z.engagement.cta[0]}</Btn>} />
        <div className="groupGrid three">
          {z.engagement.items.map(([t, d], i) => (
            <div key={t} data-reveal>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <HeadRow eyebrow={z.process.label} title={z.process.title} />
        <ol className="approach four">
          {z.process.steps.map(([s, d], i) => (
            <li key={s} data-reveal>
              <span>Step {String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{s}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel sand section intro">
        <div className="left">
          <Eyebrow>{z.why.label}</Eyebrow>
        </div>
        <div className="right" data-reveal>
          <Title text={z.why.title} className="h2" split />
          <ul className="chips">
            {z.why.points.map((t) => <li className="chipTag" key={t}>{t}</li>)}
          </ul>
          <p className="lede">{z.why.body}</p>
        </div>
      </section>

      <section className="panel dark section">
        <Head eyebrow={z.tech.label} title={z.tech.title} body={z.tech.body} cta={z.tech.cta} />
        <ul className="tagCloud">
          {z.tech.items.map((name) => (
            <li key={name} className="hasLink">
              <a href={sitePath(techHref(name))}>{name}</a>
            </li>
          ))}
        </ul>
      </section>

      <Voices />

      <section className="section twoCol">
        <div>
          <Eyebrow>{z.faq.label}</Eyebrow>
          <Title text={z.faq.title} className="h1" split />
        </div>
        <Faq items={z.faq.items} />
      </section>

      <section className="section tight">
        <Head eyebrow={z.insights.label} title={z.insights.title} body={z.insights.body} cta={z.insights.cta} />
        <ArticleCards slugs={home.insights.slugs} />
      </section>

      <Closing eyebrow={z.closing.label} title={z.closing.title} body={z.closing.body} cta={z.closing.cta} email />
    </>
  );
}
