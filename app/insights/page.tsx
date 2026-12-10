import { sitePath } from "../../lib/site";
import { articles, audiences } from "../../lib/content";
export const metadata = {
  title: "Studio insights",
  alternates: { canonical: "/insights/" },
};
export default function Insights() {
  return (
    <section className="section">
      <span className="kicker">Insights</span>
      <h1>
        A source of industry knowledge, not only a service provider<span>.</span>
      </h1>
      <div className="grid3">
        {articles.map((a) => (
          <a
            className="workCard"
            key={a.slug}
            href={sitePath("/insights/" + a.slug + "/")}
          >
            <div className="crop">
              <img src={sitePath("/stills/" + a.image + ".webp")} alt="" />
            </div>
            <small>
              {a.topic}
              {audiences[a.slug] ? " · For " + audiences[a.slug].charAt(0).toLowerCase() + audiences[a.slug].slice(1) : ""}
            </small>
            <h3>{a.title} ↗</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
