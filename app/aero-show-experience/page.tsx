import content from "../../lib/collections.json";
import { aero as s } from "../../lib/copy";
import EventGallery from "../../components/EventGallery";
import { PageHero, Head, Title, Faq, Closing } from "../../components/Blocks";
export const metadata = {
  title: "Air show and exhibition experiences",
  description: s.lede,
  alternates: { canonical: "/aero-show-experience/" },
};
export default function Aero() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="Air show experiences" cta={["Discuss a pavilion", "/contact/?service=experience-centers&project=Air%20show"]} image="/collection-media/aero-india-2027-banner.webp" alt="Aircraft in formation at an air show" chip="Aero India 2027" />
      <section className="section tight" id="aero-india-2027">
        <Head title="Plan for Aero India 2027" body={s.plan} />
        <dl className="facts">
          {content.eventFacts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>
      <section className="panel dark section twoCol" id="capabilities">
        <div><Title text="What we bring to the pavilion" split /></div>
        <ul className="tagCloud" style={{ alignContent: "start" }}>
          {s.bring.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </section>
      <section className="section tight" id="comparison">
        <Head title="Beyond a standard booth" />
        <div className="groupGrid three">
          {s.beyond.map(([h, p], i) => (
            <div key={h}>
              <span className="mono"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <div><h3>{h}</h3><p>{p}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="section tight twoCol" id="work">
        <div><Title text="Project films" split /></div>
        <div className="specs">
          {content.events.map((e) => (
            <details key={e.title}>
              <summary>{e.title} — {e.event}</summary>
              <p>{e.body}</p>
              <ul className="chips" style={{ marginBottom: 16 }}>
                {e.scope.map((item) => <li key={item} className="chipTag line">{item}</li>)}
              </ul>
              <a className="textLink" href={"https://www.youtube.com/watch?v=" + e.video}>Watch project film ↗</a>
            </details>
          ))}
        </div>
      </section>
      <EventGallery />
      <section className="section tight twoCol" id="faq">
        <div><Title text="Project questions" split /></div>
        <Faq items={s.faq} />
      </section>
      <section className="section tight twoCol" id="about-aero-india">
        <div><Title text="About the show" split /></div>
        <Faq items={content.faq.filter((x) => x.group !== "faq-service").map((x) => [x.question, x.answer] as [string, string])} />
      </section>
      <Closing title={s.closing.title} cta={s.closing.cta} />
    </>
  );
}
