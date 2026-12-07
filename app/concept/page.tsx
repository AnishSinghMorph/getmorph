import { sitePath } from "../../lib/site";
import CollectionHero from "../../components/CollectionHero";
import content from "../../lib/collections.json";
export const metadata = {
  title: "Illuminum",
  alternates: { canonical: "/concept/" },
};
export default function Concept() {
  return (
    <>
      <CollectionHero
        label="Morph / Illuminum"
        title="Light in motion."
        description="Illuminum brings moving images to façades, shopfronts and public spaces. Morph develops the idea, creates the content and engineers the display."
        image="/collection-media/vision_bg.webp"
        alt="Illuminum architectural display concept"
      >
        <a href={sitePath("/media/")} className="lineLink">
          See the LED catalogue ↗
        </a>
      </CollectionHero>
      <section className="section">
        <h2>Building the installation.</h2>
        <div className="grid3 catalogue">
          {content.concept.map((c) => (
            <figure key={c.title}>
              <img loading="lazy" src={sitePath(c.image)} alt="" />
              <figcaption>{c.title}</figcaption>
              <p>{c.body}</p>
            </figure>
          ))}
        </div>
      </section>
      <section className="section what">
        <h2>Spaces we design for.</h2>
        <ul className="typeList">
          {content.uses.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
