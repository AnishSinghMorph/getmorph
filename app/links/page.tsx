import { sitePath } from "../../lib/site";
import content from "../../lib/collections.json";
import { PageHero } from "../../components/Blocks";
export const metadata = {
  title: "Studio resources",
  alternates: { canonical: "/links/" },
};
export default function Resources() {
  return (
    <>
      <PageHero eyebrow="Studio library" title="Portfolios & reels" lede="Presentations and films from the Morph studio library." />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="rows">
          {content.resources.map((r) => (
            <a key={r.href} href={sitePath(r.href)}>
              <strong>{r.name}</strong>
              <span className="arrow" aria-hidden="true">↗</span>
              <p className="mono">{r.href.includes("youtu.be") ? "Film" : "Presentation"}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
