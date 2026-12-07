import { sitePath } from "../../lib/site";
import content from "../../lib/collections.json";
export const metadata = {
  title: "Studio resources",
  alternates: { canonical: "/links/" },
};
export default function Resources() {
  return (
    <section className="section">
      <span className="kicker">Studio library</span>
      <h1>Portfolios &amp; reels.</h1>
      {content.resources.map((r) => (
        <a className="storyRow" key={r.href} href={sitePath(r.href)}>
          <span>{r.href.includes("youtu.be") ? "Film" : "Presentation"}</span>
          <strong>{r.name}</strong>
          <b>↗</b>
        </a>
      ))}
    </section>
  );
}
