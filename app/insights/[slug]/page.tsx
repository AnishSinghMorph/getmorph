import { articles } from "../../../lib/content";
import { articleCopy } from "../../../lib/copy";
import { notFound } from "next/navigation";
import { PageHero, Btn, ArticleRows, Eyebrow } from "../../../components/Blocks";
type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
async function find(params: Params["params"]) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Params) {
  const a = await find(params);
  const c = articleCopy[a.slug];
  return {
    title: c.name,
    description: c.intro,
    alternates: { canonical: "/insights/" + a.slug + "/" },
  };
}
export default async function Article({ params }: Params) {
  const a = await find(params);
  const c = articleCopy[a.slug];
  const more = articles.filter((x) => x.slug !== a.slug && x.service === a.service).slice(0, 3).map((x) => x.slug);
  return (
    <article style={{ display: "grid", gap: 8 }}>
      <PageHero eyebrow={c.eyebrow} title={c.title} lede={c.intro} name={<a href="../">← {c.name}</a>} image={"/stills/" + a.image + ".webp"} chip={c.eyebrow} />
      <div className="section tight">
        <div className="prose">
          {c.sections.map(([h, p], i) => (
            <section key={h} data-reveal>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h2>{h}</h2>
              <p>{p}</p>
            </section>
          ))}
          <div className="btns">
            {c.ctas.map(([label, href], i) => <Btn key={href} href={href} tone={i ? "ghost" : ""}>{label}</Btn>)}
          </div>
        </div>
      </div>
      {more.length > 0 && (
        <section className="section tight twoCol">
          <div><Eyebrow>Read the insight</Eyebrow></div>
          <ArticleRows slugs={more} />
        </section>
      )}
    </article>
  );
}
