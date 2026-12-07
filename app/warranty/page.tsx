import { sitePath } from "../../lib/site";
import CollectionHero from "../../components/CollectionHero";
import content from "../../lib/collections.json";
export const metadata = {
  title: "LED warranty and support",
  alternates: { canonical: "/warranty/" },
};
export default function Warranty() {
  return (
    <>
      <CollectionHero
        label="Illuminum / Support"
        title="LED care in the field."
        description="Morph’s in-house service team supports LED installations from commissioning through maintenance and repair."
        image="/collection-media/warranty_banner.webp"
        alt="Illuminum LED display installation"
      >
        <a
          className="pill primary"
          href={sitePath("/contact/?project=LED%20support")}
        >
          Request support ↗
        </a>
      </CollectionHero>
      <section className="section">
        <h2>Service and maintenance.</h2>
        {content.warranty.map((w) => (
          <div className="specRow" key={w.title}>
            <img src={sitePath(w.image)} loading="lazy" alt="" />
            <div>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
