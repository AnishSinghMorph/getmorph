import { sitePath } from "../../lib/site";
import CollectionHero from "../../components/CollectionHero";
import EventGallery from "../../components/EventGallery";
import content from "../../lib/collections.json";
export const metadata = {
  title: "Air show and exhibition experiences",
  alternates: { canonical: "/aero-show-experience/" },
};
export default function Aero() {
  return (
    <>
      <CollectionHero
        label="Morph / Exhibitions"
        title="Inside the pavilion."
        description="Exhibition spaces, original films, interactive displays and fabrication for air shows and industry events."
        image="/collection-media/aero-india-2027-banner.webp"
        alt="Aircraft in formation at an air show"
      >
        <a
          className="pill primary"
          href={sitePath(
            "/contact/?service=phygital-experiences&project=Air%20show",
          )}
        >
          Discuss a pavilion ↗
        </a>
      </CollectionHero>
      <section className="section what" id="aero-india-2027">
        <h2>Aero India 2027.</h2>
        <dl className="facts">
          {content.eventFacts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="section" id="capabilities">
        <h2>Pavilion capabilities.</h2>
        {content.capabilities.map((c) => (
          <details key={c.title}>
            <summary>{c.title}</summary>
            <p>{c.body}</p>
          </details>
        ))}
      </section>
      <section className="section" id="comparison">
        <h2>Planning the stand.</h2>
        <div
          className="scrollTable"
          tabIndex={0}
          aria-label="Pavilion comparison"
        >
          <table>
            <tbody>
              {content.comparison.map(([k, ...rest]) => (
                <tr key={k}>
                  <th>{k}</th>
                  {rest.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="section" id="work">
        <h2>Project films.</h2>
        {content.events.map((e) => (
          <details key={e.title}>
            <summary>
              {e.title} · {e.event}
            </summary>
            <p>{e.body}</p>
            <ul>
              {e.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              className="lineLink"
              href={"https://www.youtube.com/watch?v=" + e.video}
            >
              Watch project film ↗
            </a>
          </details>
        ))}
      </section>
      <EventGallery />
      {["faq-service", "faq-event"].map((group, i) => (
        <section
          className="section"
          id={i ? "about-aero-india" : "faq"}
          key={group}
        >
          <h2>{i ? "About Aero India." : "Project questions."}</h2>
          {content.faq
            .filter((x) =>
              i ? x.group !== "faq-service" : x.group === "faq-service",
            )
            .map((x) => (
              <details key={x.question}>
                <summary>{x.question}</summary>
                <p>{x.answer}</p>
              </details>
            ))}
        </section>
      ))}
    </>
  );
}
