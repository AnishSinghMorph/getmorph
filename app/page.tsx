import { sitePath } from "../lib/site";
import { projects } from "../lib/content";
import { home, emerging } from "../lib/copy";
import { Btn, Title, Eyebrow, Head, WorkCard, ArticleRows, Faq, Closing } from "../components/Blocks";
import Grain from "../components/Grain";
import Clients from "../components/Clients";
import ServiceSwitcher from "../components/ServiceSwitcher";
import Method from "../components/Method";
import Showreel from "../components/Showreel";
import Voices from "../components/Voices";
import { StructuredData } from "../components/StructuredData";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const [first, ...rest] = home.work.items.map(([slug, title]) => [projects.find((p) => p.slug === slug)!, title] as const);
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: home.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <section className="hero">
        <Grain />
        <Eyebrow>{home.eyebrow}</Eyebrow>
        <div className="heroGrid">
          <Title text={home.title} as="h1" className="display" split />
          <div className="heroSide">
            <p className="lede">{home.lede}</p>
            <div className="btns">
              <Btn href={home.ctas[0][1]} tone="light">{home.ctas[0][0]}</Btn>
              <Btn href={home.ctas[1][1]} tone="ghost">{home.ctas[1][0]}</Btn>
            </div>
          </div>
        </div>
        <div className="heroRow mono">
          <span>{home.row.slice(0, 3).join(". ")}.</span>
          <span>{home.row[3]}</span>
          <span>(Scroll to explore ↓)</span>
        </div>
        <div className="heroMark" aria-hidden="true">
          <img src={sitePath("/wordmark.svg")} alt="" width="1200" height="276" />
          <sup>®</sup>
        </div>
      </section>

      <section className="partners">
        <Head eyebrow={home.partners.label} title={home.partners.title} body={home.partners.body} />
        <Clients />
      </section>

      <section className="section intro">
        <div className="left">
          <Eyebrow>{home.studio.label}</Eyebrow>
          <Title text={home.studio.title} className="display" split />
        </div>
        <div className="right" data-reveal>
          <p className="statement">
            Filmmakers. Storytellers. Designers. Technologists. Engineers. Different minds working together to turn{" "}
            <span className="hl">imagination into reality.</span>
          </p>
          <Btn href={home.studio.cta[1]} tone="orange">{home.studio.cta[0]}</Btn>
        </div>
      </section>

      <section className="section tight">
        <Head eyebrow={home.work.label} title={home.work.title} cta={home.work.cta} />
        <div className="cards">
          <div className="wide"><WorkCard p={first[0]} title={first[1]} wide /></div>
          {rest.map(([p, title]) => <WorkCard key={p.slug} p={p} title={title} />)}
        </div>
      </section>

      <section className="panel orange section">
        <Head eyebrow={home.services.label} title={home.services.title} cta={home.services.cta} />
        <ServiceSwitcher />
      </section>

      <section className="panel dark section">
        <div className="aboutGrid">
          <div>
            <Eyebrow>{home.about.label}</Eyebrow>
            <Title text={home.about.title} className="h2" split />
            <dl className="stats">
              {home.stats.map(([n, l]) => (
                <div key={l}>
                  <dt className="mono">{l}</dt>
                  <dd data-count>{n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <div className="portrait" data-parallax>
              <img src={sitePath("/stills/train.webp")} alt="A fighter cockpit simulator facing a curved panoramic display" loading="lazy" />
              <span className="chipTag"><span className="live" />{home.row[3]}</span>
            </div>
            <p className="lede">{home.about.body}</p>
          </div>
        </div>
      </section>

      <section className="reelBlock">
        <video className="bg" src={sitePath("/films/morph-showreel.mp4")} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" poster={sitePath("/stills/entrance.webp")} />
        <Eyebrow>{home.showreel.label}</Eyebrow>
        <div className="foot">
          <div style={{ display: "grid", gap: 20, maxWidth: 760 }}>
            <Title text={home.showreel.title} className="h1" split />
            <p className="lede">{home.showreel.body}</p>
          </div>
          <Showreel />
        </div>
      </section>

      <section className="method">
        <Head eyebrow={home.method.label} title={home.method.title} body={home.method.steps.join(". ") + "."} />
        <Method steps={home.method.steps.map((s) => [s, ""] as [string, string])} />
      </section>

      <section className="panel sand section intro">
        <div className="left">
          <Eyebrow>{home.why.label}</Eyebrow>
        </div>
        <div className="right" data-reveal>
          <Title text={home.why.title} className="h2" split />
          <p className="lede">{home.why.body}</p>
        </div>
      </section>

      <section className="panel dark section">
        <Head eyebrow={home.tech.label} title={home.tech.title} body={home.tech.body} cta={home.tech.cta} />
        <ul className="tagCloud">
          {emerging.items.map(([name, , href]) => (
            <li key={name} className="hasLink">
              <a href={sitePath(href)}>{name}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section tight twoCol">
        <div>
          <Eyebrow>{home.insights.label}</Eyebrow>
          <Title text={home.insights.title} className="h2" split />
          <p className="lede">{home.insights.body}</p>
          <div><Btn href={home.insights.cta[1]}>{home.insights.cta[0]}</Btn></div>
        </div>
        <ArticleRows slugs={home.insights.slugs} />
      </section>

      <section className="section tight twoCol">
        <div>
          <Title text="Frequently asked questions" className="h2" split />
        </div>
        <Faq items={home.faq} />
      </section>

      <Voices />

      <Closing title={home.closing.title} body={home.closing.body} cta={home.closing.cta} />
    </>
  );
}
