import { sitePath } from "../../lib/site";
import { servicesHub as s, disciplines } from "../../lib/copy";
import { PageHero, Head, Eyebrow, Title, Faq, Closing } from "../../components/Blocks";
import Method from "../../components/Method";

export const metadata = {
  title: "Services",
  description: s.lede,
  alternates: { canonical: "/services/" },
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} image="/stills/entrance.webp" alt="A striped entrance tunnel lit by rows of warm bulbs" chip="Film. Experience. Technology." />
      <section className="section tight">
        <Head eyebrow="Services" title={s.startLabel} />
        <div className="groupGrid three">
          {disciplines.map((d, i) => (
            <a key={d.slug} href={sitePath("/" + d.slug + "/")}>
              <span className="mono"><span>{String(i + 1).padStart(2, "0")}</span><span>{d.name}</span></span>
              <div>
                <h3>{d.title}<span className="dot">.</span></h3>
                <p>{d.hub}</p>
              </div>
              <span className="textLink" style={{ justifySelf: "start" }}>{d.cta} ↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="panel dark section">
        <Head title="Ways to work together" />
        <div className="groupGrid three">
          {s.ways.map(([h, p], i) => (
            <div key={h}>
              <span className="mono"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <div><h3>{h}</h3><p>{p}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="method">
        <Head eyebrow="The studio method" title={s.method.steps.join(". ")} body={s.method.body} />
        <Method steps={s.method.steps.map((t) => [t, ""] as [string, string])} />
      </section>
      <section className="section tight twoCol">
        <div><Title text="Questions before we begin" split /></div>
        <Faq items={s.faq} />
      </section>
      <Closing title={s.closing.title} cta={s.closing.cta} />
    </>
  );
}
