import { sitePath } from "../../lib/site";
import content from "../../lib/collections.json";
import { warranty as s } from "../../lib/copy";
import { PageHero, Btn } from "../../components/Blocks";
export const metadata = {
  title: "LED warranty and support",
  description: s.lede,
  alternates: { canonical: "/warranty/" },
};
export default function Warranty() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="Warranty & support" cta={["Request support", "/contact/?project=LED%20support"]} image="/collection-media/warranty_banner.webp" alt="Illuminum LED display installation" chip="Illuminum by Morph" />
      <section className="section tight">
        <div className="tiles" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          {s.items.map(([h, p], i) => (
            <div className="tile" key={h}>
              <div className="tileImg"><img src={sitePath(content.warranty[i].image)} loading="lazy" alt="" /></div>
              <div className="tileBody"><span className="mono muted">{String(i + 1).padStart(2, "0")}</span><h3>{h}</h3><p>{p}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="panel orange section intro">
        <div className="left"><span className="eyebrow">Support</span></div>
        <div className="right" data-reveal>
          <h2 className="h2">Request assistance<span>.</span></h2>
          <p className="lede">{s.request}</p>
          <Btn href="/contact/?project=LED%20support">Contact LED support</Btn>
        </div>
      </section>
    </>
  );
}
