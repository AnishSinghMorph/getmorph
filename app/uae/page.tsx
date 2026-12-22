import content from "../../lib/collections.json";
import { uae as s } from "../../lib/copy";
import RegionalEnquiry from "../../components/RegionalEnquiry";
import { PageHero, Head, Title } from "../../components/Blocks";
export const metadata = {
  title: "Morph Dubai studio",
  description: s.lede,
  alternates: { canonical: "/uae/" },
};
export default function UAE() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="Morph UAE" cta={["Contact the Dubai studio", "#enquiry"]} image="/collection-media/event-dubai-government-stage.webp" alt="A live event stage in Dubai" chip="Morph / Dubai" />
      <section className="section tight">
        <Head title="What we create" />
        <div className="groupGrid">
          {s.create.map(([h, p], i) => (
            <div key={h}>
              <span className="mono"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <div>
                <h3>{h}</h3>
                <p>{p}</p>
                <ul className="chips" style={{ marginTop: 18 }}>
                  {content.regionalServices[i]?.items.map((x) => <li key={x} className="chipTag line">{x}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section tight twoCol">
        <div><Title text="See the work" split /></div>
        <div className="specs">
          {content.regionalFilms.map((g, i) => (
            <details key={g.name}>
              <summary>{s.create[i]?.[0] ?? g.name}</summary>
              <div className="rows" style={{ marginBottom: 20 }}>
                {g.films.map((f) => (
                  <a key={f.video} href={"https://www.youtube.com/watch?v=" + f.video}>
                    <strong>{f.name}</strong>
                    <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>
      <section className="contactGrid" id="enquiry">
        <div className="panel dark">
          <div style={{ display: "grid", gap: 18 }}>
            <span className="eyebrow">Dubai enquiries</span>
            <Title text={s.closing} className="h2" />
          </div>
          <div className="contactLines">
            <span className="lede">Cluster R, Jumeirah Lake Towers, Dubai.</span>
            <a className="big" href="tel:+971566548549">+971 56 654 8549</a>
            <a className="big" href="mailto:hello@getmorph.com">hello@getmorph.com</a>
          </div>
        </div>
        <div className="panel sand">
          <RegionalEnquiry />
        </div>
      </section>
    </>
  );
}
