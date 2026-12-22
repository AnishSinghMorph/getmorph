import { sitePath } from "../../lib/site";
import { articles } from "../../lib/content";
import { insightsPage as s, articleCopy } from "../../lib/copy";
import { PageHero } from "../../components/Blocks";
export const metadata = {
  title: "Studio insights",
  description: s.lede,
  alternates: { canonical: "/insights/" },
};
export default function Insights() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede}>
        <ul className="chips">
          {s.topics.map((t) => <li key={t} className="chipTag line">{t}</li>)}
        </ul>
      </PageHero>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="tiles">
          {articles.map((a) => {
            const c = articleCopy[a.slug];
            return (
              <a className="tile" key={a.slug} href={sitePath("/insights/" + a.slug + "/")}>
                <div className="tileImg"><img src={sitePath("/stills/" + a.image + ".webp")} alt="" loading="lazy" /></div>
                <div className="tileBody">
                  <span className="mono muted">{c.eyebrow}</span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <span className="textLink" style={{ justifySelf: "start", marginTop: 8 }}>Explore an idea ↗</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
