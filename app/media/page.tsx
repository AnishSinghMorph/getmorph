import { sitePath } from "../../lib/site";
import content from "../../lib/collections.json";
import { media as s } from "../../lib/copy";
import { PageHero, Head, Btn, Closing } from "../../components/Blocks";
export const metadata = {
  title: "LED displays and product catalogue",
  description: s.lede,
  alternates: { canonical: "/media/" },
};
export default function Media() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="LED catalogue" cta={["Explore the display series", "#series"]} image="/stills/light.webp" alt="A curved LED stage in a ballroom" chip="Illuminum by Morph" />
      <section className="section tight">
        <Head title="Display formats" />
        <div className="tiles">
          {s.formats.map(([name, body], i) => (
            <figure className="tile" key={name} style={{ margin: 0 }}>
              <div className="tileImg"><img alt="" loading="lazy" src={sitePath("/collection-media/product_" + (i + 1) + ".webp")} /></div>
              <figcaption className="tileBody"><h3>{name}</h3><p>{body}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="section tight" id="series">
        <Head title="Product series" />
        <div className="specs">
          {content.series.map((x) => (
            <details key={x.name}>
              <summary>{x.name}</summary>
              <div className="specRow">
                <img loading="lazy" src={sitePath(x.image)} alt={x.name} />
                <div>
                  <p>{x.description}</p>
                  {x.sizes.map((size) => <p key={size}>{size}</p>)}
                  <a className="textLink" href={sitePath("/contact/?project=" + encodeURIComponent(x.name))}>Discuss a display ↗</a>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section className="panel dark section intro">
        <div className="left"><span className="eyebrow">Illuminum</span></div>
        <div className="right" data-reveal>
          <h2 className="h2">Choose for the space<span className="dot">.</span></h2>
          <p className="lede">{s.choose}</p>
          <div className="btns">
            <Btn href="/insights/led-or-projection/" tone="light">Read the display guide</Btn>
            <Btn href="/warranty/" tone="ghost">Warranty & field support</Btn>
          </div>
        </div>
      </section>
      <Closing title={s.closing.title} cta={s.closing.cta} />
    </>
  );
}
