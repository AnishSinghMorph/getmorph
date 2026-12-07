import { sitePath } from "../../lib/site";
import { technologies, services } from "../../lib/content";
export const metadata = {
  title: "Emerging technologies",
  alternates: { canonical: "/emerging-technologies/" },
};
export default function Technologies() {
  return (
    <>
      <section className="splitHero">
        <div>
          <span className="kicker">Technology library</span>
          <h1>Technology in use.</h1>
          <p>
            Explore the tools behind interactive installations, spatial
            storytelling and digital applications.
          </p>
        </div>
        <img
          src={sitePath("/stills/spatial.webp")}
          alt="A spatial visualisation extending across an immersive environment"
        />
      </section>
      <section className="section">
        <h2>Explore the library.</h2>
        {technologies.map(([title, description, i]) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{description}</p>
            <a
              className="lineLink"
              href={sitePath("/" + services[i].slug + "/")}
            >
              Explore {services[i].short.toLowerCase()} ↗
            </a>
          </details>
        ))}
        <p>
          <a className="lineLink" href={sitePath("/media/")}>
            Browse the LED product catalogue ↗
          </a>
        </p>
      </section>
    </>
  );
}
