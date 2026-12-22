import { sitePath } from "../../lib/site";
import { emerging as s } from "../../lib/copy";
import { PageHero, Head, Btn, Closing } from "../../components/Blocks";
export const metadata = {
  title: "Emerging technology solutions in Bengaluru",
  description: s.lede,
  alternates: { canonical: "/emerging-technologies/" },
};
export default function Technologies() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="Emerging Tech" image="/stills/spatial.webp" alt="A spatial visualisation extending across an immersive environment" chip="12 technologies" />
      <section className="section tight">
        <Head title={s.listTitle} />
        <div className="groupGrid three">
          {s.items.map(([name, body, href], i) => (
            <a key={name} href={sitePath(href)}>
              <span className="mono"><span>{String(i + 1).padStart(2, "0")}</span><span>↗</span></span>
              <div><h3>{name}</h3><p>{body}</p></div>
            </a>
          ))}
        </div>
      </section>
      <section className="panel dark section intro">
        <div className="left"><span className="eyebrow">Explore in practice</span></div>
        <div className="right">
          <div className="btns">
            {s.practice.map(([l, h], i) => <Btn key={h} href={h} tone={i ? "ghost" : "light"}>{l}</Btn>)}
          </div>
        </div>
      </section>
      <Closing title={s.closing.title} cta={s.closing.cta} />
    </>
  );
}
