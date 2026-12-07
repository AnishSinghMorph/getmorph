import { sitePath } from "../../lib/site";
import { services } from "../../lib/content";
export const metadata = {
  title: "About Morph Digital Solutions in Bengaluru",
  description: "Meet the team behind Morph’s filmmaking, software, spatial design and experience engineering.",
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
            Morph Digital Solutions is a Bengaluru-based creative technology, AI filmmaking and experience engineering company. Our filmmakers,
            designers, developers and experience engineers work on the same
            brief from concept through installation.
          </p>
        </div>
        <img
          src={sitePath("/stills/work-2.webp")}
          alt="Visitors exploring an interactive display at RMZ Ecoworld"
        />
      </section>
      <section className="section studio">
        <div>
          <span className="kicker">Our story</span>
          <h2>One team. From imagination to implementation.</h2>
        </div>
        <p>
          We connect creative and technical disciplines that traditionally operate independently, and turn ambitious ideas into films, spaces and software people can watch, enter and operate.
        </p>
      </section>
      <section className="section what">
        <div className="sectionHead">
          <span className="kicker">Our disciplines</span>
          <h2>Seven crafts, one brief.</h2>
        </div>
        <ul className="tags">
          {["Strategy", "Storytelling", "Film", "Spatial design", "Software", "AV integration", "Fabrication"].map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>
      <section className="section what">
        <div className="sectionHead">
          <span className="kicker">Industries</span>
          <h2>Where complex ideas need explaining.</h2>
        </div>
        <ul className="tags">
          {["Technology", "Banking & financial services", "Healthcare & pharmaceuticals", "Manufacturing", "Aerospace", "Automotive", "Retail & hospitality"].map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>
      <section className="section what">
        <h2>Five verticals.</h2>
        <div className="serviceList">
          {services.map((s) => (
            <a key={s.slug} href={sitePath("/" + s.slug + "/")}>
              <strong>{s.name}</strong>
              <span aria-hidden="true">↗</span>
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
