import { sitePath } from "../../lib/site";
import content from "../../lib/collections.json";
import { illuminum as s } from "../../lib/copy";
import { PageHero, Head, Title, Closing } from "../../components/Blocks";
export const metadata = {
  title: "Illuminum",
  description: s.lede,
  alternates: { canonical: "/concept/" },
};
export default function Concept() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="Illuminum" cta={["See the LED catalogue", "/media/"]} image="/collection-media/vision_bg.webp" alt="Illuminum architectural display concept" chip="Illuminum" />
      <section className="section tight">
        <Head title="Three elements. One installation" />
        <div className="tiles">
          {s.elements.map(([h, p], i) => (
            <figure className="tile" key={h} style={{ margin: 0 }}>
              <div className="tileImg"><img loading="lazy" src={sitePath(content.concept[i].image)} alt="" /></div>
              <figcaption className="tileBody"><span className="mono muted">{String(i + 1).padStart(2, "0")}</span><h3>{h}</h3><p>{p}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="panel dark section twoCol">
        <div><Title text="Where light comes to life" split /></div>
        <ul className="tagCloud" style={{ alignContent: "start" }}>
          {s.places.map((u) => <li key={u}>{u}</li>)}
        </ul>
      </section>
      <section className="section tight intro">
        <div className="left"><span className="eyebrow">Illuminum</span></div>
        <div className="right" data-reveal>
          <Title text="Design meets engineering" split />
          <p className="lede">{s.design}</p>
        </div>
      </section>
      <Closing title={s.closing.title} cta={s.closing.cta} />
    </>
  );
}
