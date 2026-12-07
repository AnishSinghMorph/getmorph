import { sitePath } from "../../../lib/site";
import { articles, services } from "../../../lib/content";
import { notFound } from "next/navigation";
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
  return {
    title: a.title,
    description: a.intro,
    alternates: { canonical: "/insights/" + a.slug + "/" },
  };
}
export default async function Article({ params }: Params) {
  const a = await find(params);
  return (
    <article>
      <section className="splitHero">
        <div>
          <a className="kicker" href={sitePath("/insights/")}>
            ← Insights / {a.topic}
          </a>
          <h1>{a.title}</h1>
          <p>{a.intro}</p>
        </div>
        <img src={sitePath("/stills/" + a.image + ".webp")} alt="" />
      </section>
      <div className="prose">
        {a.sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
        <a className="lineLink" href={sitePath("/" + a.service + "/")}>
          {services.find((s) => s.slug === a.service)?.name} ↗
        </a>
      </div>
    </article>
  );
}
