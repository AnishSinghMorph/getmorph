import CollectionHero from "../../components/CollectionHero";
import content from "../../lib/collections.json";
import RegionalEnquiry from "../../components/RegionalEnquiry";
export const metadata = {
  title: "Morph Dubai studio",
  alternates: { canonical: "/uae/" },
};
export default function UAE() {
  return (
    <>
      <CollectionHero
        label="Morph / Dubai"
        title="Production in the UAE."
        description="Film, interactive installations and live experiences for audiences across the UAE and Saudi Arabia."
        image="/collection-media/event-dubai-government-stage.webp"
        alt="A live event stage in Dubai"
      >
        <a className="pill primary" href="#enquiry">
          Contact the Dubai studio ↓
        </a>
      </CollectionHero>
      <section className="section">
        <h2>What we do.</h2>
        {content.regionalServices.map((s) => (
          <details key={s.name}>
            <summary>{s.name}</summary>
            <p>{s.items.join(" · ")}</p>
          </details>
        ))}
      </section>
      <section className="section">
        <h2>Project films.</h2>
        {content.regionalFilms.map((g) => (
          <details key={g.name}>
            <summary>{g.name}</summary>
            {g.films.map((f) => (
              <a
                key={f.video}
                className="storyRow"
                href={"https://www.youtube.com/watch?v=" + f.video}
              >
                <strong>{f.name}</strong>
                <b>↗</b>
              </a>
            ))}
          </details>
        ))}
      </section>
      <section className="section contact" id="enquiry">
        <div>
          <h2>Dubai enquiries.</h2>
          <p>Cluster R, Jumeirah Lake Towers, Dubai</p>
          <a className="lineLink" href="tel:+971566548549">
            +971 56 654 8549
          </a>
          <br />
          <a href="mailto:hello@getmorph.com">hello@getmorph.com</a>
        </div>
        <RegionalEnquiry />
      </section>
    </>
  );
}
