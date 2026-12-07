import { sitePath } from "../lib/site";
import { services, projects, articles } from "../lib/content";
import Showreel from "../components/Showreel";
import { WorkCard } from "../components/Work";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="masthead" aria-label="Morph studio">
        <div className="mastIntro">
          <div className="heroTop">
            <span className="eyebrow">
              <i /> Creative technology studio
            </span>
            <span className="heroLoc">Bengaluru, India</span>
          </div>
          <div className="mastLayout">
            <h1 className="mastTitle">
              Creating what’s{" "}
              <em>
                NXT<span>+</span>
              </em>
            </h1>
            <div className="mastCopy">
              <p>Films, experience centres and interactive installations.</p>
              <a href="#services" className="lineLink">
                Explore our services ↓
              </a>
            </div>
          </div>
        </div>
        <div className="reelFrame">
          <img
            src={sitePath("/stills/entrance.webp")}
            alt="A striped entrance tunnel lit by rows of warm bulbs"
            fetchPriority="high"
          />
          <div className="filmControls">
            <span className="filmCredit">
              Bain in Wonderland <small>Entrance installation</small>
            </span>
            <Showreel />
          </div>
        </div>
      </section>
      <section className="section what" id="services">
        <div className="sectionHead">
          <span className="kicker">Capabilities</span>
          <h2>
            What we do<span>.</span>
          </h2>
        </div>
        <div className="serviceList">
          {services.map((s) => (
            <a href={sitePath("/" + s.slug + "/")} key={s.slug}>
              <img
                src={sitePath("/stills/" + s.image + ".webp")}
                loading="lazy"
                alt=""
              />
              <strong>{s.name}</strong>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="bar">
          <div className="sectionHead">
            <span className="kicker">Project archive</span>
            <h2>
              Selected work<span>.</span>
            </h2>
          </div>
          <a className="lineLink" href={sitePath("/case-studies/")}>
            All projects ↗
          </a>
        </div>
        <div className="grid3">
          {[projects[0], projects[14], projects[20]].map((p) => (
            <WorkCard p={p} key={p.slug} />
          ))}
        </div>
      </section>
      <section className="section studio">
        <img
          loading="lazy"
          src={sitePath("/stills/lab.webp")}
          alt="Touchscreen console in the Baxter experience centre"
        />
        <div>
          <span className="kicker">The studio</span>
          <h2>
            From first sketch
            <br />
            to opening day.
          </h2>
          <p>
            Filmmakers, spatial designers, developers and AV engineers work
            together in Bengaluru. We take a project through strategy, concept,
            design, content, technology and build.
          </p>
          <a className="lineLink" href={sitePath("/about/")}>
            Meet Morph ↗
          </a>
        </div>
      </section>
      <section className="section">
        <div className="bar">
          <h2>
            Insights<span>.</span>
          </h2>
          <a className="lineLink" href={sitePath("/insights/")}>
            All insights ↗
          </a>
        </div>
        {articles.map((a) => (
          <a
            className="storyRow"
            key={a.slug}
            href={sitePath("/insights/" + a.slug + "/")}
          >
            <span>{a.topic}</span>
            <strong>{a.title}</strong>
            <b>↗</b>
          </a>
        ))}
      </section>
    </>
  );
}
