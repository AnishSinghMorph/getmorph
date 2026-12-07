import { sitePath } from "../../lib/site";
import { services } from "../../lib/content";
import Clients from "../../components/Clients";

// Carried over from the previous getmorph.com About page.
const story = [
  ["One team, end to end", "Most experience projects are split across an agency, a production house, a fabricator and an AV integrator, and most of the risk lives in the gaps between them. We do all four. Concept and creative development, film and 3D content, interactive software, LED and display engineering, fabrication and on-site installation sit under one roof, so scope, schedule and accountability never get lost in a hand-off."],
  ["Built in-house", "Large-format work needs a workshop, not just a studio. We build full-scale replicas in-house, including helicopters, armoured vehicles and aircraft cockpit mock-ups, alongside interactive touch walls, smart tables with object recognition and flight simulator cockpits. Because fabrication, original film and interactive software carry long lead times, we recommend starting pavilion planning 12 to 18 weeks before a show."],
  ["Supported after handover", "An installation is only as good as its second year. Our in-house service team handles repair and support directly, with chip-level repair capability and real-time cloud monitoring across display installations. Outdoor displays are specified to IP65 and above, from 800 to 5,500 nits depending on the environment."],
  ["Where we work", "Morph is based in Bengaluru, works across India and has a presence in the UAE. Projects have run in Bengaluru, Delhi, Chennai, Dubai and California, across corporate campuses, trade shows and national defence exhibitions, including Aero India, DefExpo, Wings India, the Dubai Airshow and the Singapore Airshow."],
];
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
            Established in 2009, Morph Digital Solutions is a Bengaluru-based creative technology, AI filmmaking and experience engineering company with 1,000+ projects for 100+ brands. Our filmmakers,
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
      {story.map(([title, text]) => (
        <section className="section what" key={title}>
          <h2>{title}.</h2>
          <p className="lede wide">{text}</p>
        </section>
      ))}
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
      <Clients />
      <section className="section">
        <h2>See the work.</h2>
        <p>
          Experience centres for Baxter, RMZ Ecoworld, Business Sweden and Tata Elxsi, film for Wipro’s Silicon Valley Innovation Centre, and defence pavilions including DRDO at Aero India 2025 and ADA’s 25 Years of LCA.
        </p>
        <a className="lineLink" href={sitePath("/case-studies/")}>
          Open the project archive ↗
        </a>
      </section>
    </>
  );
}
