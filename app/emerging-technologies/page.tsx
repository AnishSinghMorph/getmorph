import { sitePath } from "../../lib/site";
import { technologies } from "../../lib/technology";
export const metadata = {
  title: "Emerging technology solutions in Bengaluru",
  description: "Explore twelve technologies for enterprise films, interactive exhibits and experience centres with Morph project films and commissioning guides.",
  alternates: { canonical: "/emerging-technologies/" },
};
export default function Technologies() {
  return (
    <>
      <section className="splitHero">
        <div>
          <span className="kicker">Emerging technology</span>
          <h1>Show what we know, not only what we sell.</h1>
          <p>
            We explore and integrate emerging technologies to solve creative
            and enterprise communication challenges. Each one links to a Morph
            project or guide.
          </p>
        </div>
        <img
          src={sitePath("/stills/spatial.webp")}
          alt="A spatial visualisation extending across an immersive environment"
        />
      </section>
      <section className="section">
        <h2>Explore the library.</h2>
        {technologies.map(([title, description, href, label]) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{description}</p>
            <a
              className="lineLink"
              href={sitePath(href)}
            >
              {label} ↗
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
