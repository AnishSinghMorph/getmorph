import { sitePath } from "../../lib/site";
import { articles } from "../../lib/content";
export const metadata = {
  title: "Studio insights",
  alternates: { canonical: "/insights/" },
};
export default function Insights() {
  return (
    <section className="section">
      <span className="kicker">Ideas for what’s next</span>
      <h1>
        Insights<span>.</span>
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
            <small>{a.topic}</small>
            <h3>{a.title} ↗</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
