import { sitePath } from "../../lib/site";
import CollectionHero from "../../components/CollectionHero";
import content from "../../lib/collections.json";
export const metadata = {
  title: "LED displays and product catalogue",
  alternates: { canonical: "/media/" },
};
export default function Media() {
  return (
    <>
      <CollectionHero
        label="Illuminum / Displays"
        title="Every pixel matters."
        description="Modular LED displays for retail, exhibition halls and architectural installations. Compare the surface, viewing distance and pixel pitch for your space."
        image="/stills/light.webp"
        alt="A curved LED stage in a ballroom"
      >
        <a className="lineLink" href="#series">
          Explore the series ↓
        </a>
      </CollectionHero>
      <section className="section">
        <div className="sectionHead">
          <h2>Display formats.</h2>
        </div>
        <div className="grid3 catalogue">
          {[
            "Indoor LED",
            "Outdoor LED",
            "Custom LED",
            "Transparent LED",
            "Flexible LED",
            "GOB LED",
          ].map((name, i) => (
            <figure key={name}>
              <img
                alt=""
                loading="lazy"
                src={sitePath("/collection-media/product_" + (i + 1) + ".webp")}
              />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="section" id="series">
        <h2>Product series.</h2>
        {content.series.map((s) => (
          <details key={s.name}>
            <summary>{s.name}</summary>
            <div className="specRow">
              <img loading="lazy" src={sitePath(s.image)} alt={s.name} />
              <div>
                <p>{s.description}</p>
                {s.sizes.map((size) => (
                  <p key={size}>{size}</p>
                ))}
                <a
                  className="lineLink"
                  href={sitePath(
                    "/contact/?project=" + encodeURIComponent(s.name),
                  )}
                >
                  Enquire about this series ↗
                </a>
              </div>
            </div>
          </details>
        ))}
      </section>
      <section className="section what">
        <h2>Indoor or outdoor?</h2>
        <div>
          <p>
            Choose pixel pitch around the closest viewing position. Indoor
            modules can be assembled to match the screen dimensions. Outdoor
            installations also need brightness, weather protection and service
            access.
          </p>
          <a
            className="lineLink"
            href={sitePath("/insights/led-or-projection/")}
          >
            Read the display guide ↗
          </a>
          <br />
          <a className="lineLink" href={sitePath("/warranty/")}>
            Warranty and field support ↗
          </a>
        </div>
      </section>
    </>
  );
}
