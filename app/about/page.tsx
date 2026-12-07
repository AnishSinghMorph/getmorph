import { sitePath } from "../../lib/site";
import { services } from "../../lib/content";
export const metadata = {
  title: "About the studio",
  alternates: { canonical: "/about/" },
};
export default function About() {
  return (
    <>
      <section className="splitHero">
        <div>
          <span className="kicker">About Morph</span>
          <h1>Creativity backed by engineering.</h1>
          <p>
            We’re a Bengaluru-based creative technology studio. Our filmmakers,
            designers, developers and experience engineers work on the same
            brief from concept through installation.
          </p>
        </div>
        <img
          src={sitePath("/stills/work-2.webp")}
          alt="Visitors exploring an interactive display at RMZ Ecoworld"
        />
      </section>
      <section className="section what">
        <h2>One team, five disciplines.</h2>
        <div className="serviceList">
          {services.map((s) => (
            <a key={s.slug} href={sitePath("/" + s.slug + "/")}>
              <strong>{s.name}</strong>
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>Where we work.</h2>
        <p>
          Explore enterprise, healthcare, retail and exhibition projects from
          Bengaluru to California and Dubai.
        </p>
        <a className="lineLink" href={sitePath("/case-studies/")}>
          Open the project archive ↗
        </a>
      </section>
    </>
  );
}
