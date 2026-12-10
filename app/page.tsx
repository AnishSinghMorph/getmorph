import { sitePath } from "../lib/site";
import { services, projects, articles } from "../lib/content";
import { technologies } from "../lib/technology";
import Showreel from "../components/Showreel";
import { WorkCard } from "../components/Work";
import Clients from "../components/Clients";
export const metadata = {
  title: { absolute: "Morph | AI Filmmaking, Experience Centres & Creative Technology" },
  description: "Morph is a Bengaluru-based AI film production and creative technology company specialising in turnkey experience centres, immersive experiences and interactive solutions.",
  alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="masthead" aria-label="Morph studio">
        <div className="mastIntro">
          <div className="heroTop">
            <span className="eyebrow">
              <i /> Creative technology. AI filmmaking. Experience engineering.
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
              <p>AI films, experience centres and emerging technology for brands and enterprises worldwide.</p>
              <div className="mastActions">
                <a className="pill primary" href={sitePath("/contact/")}>
                  Let’s create what’s next <span>↗</span>
                </a>
                <a href="#services" className="lineLink">
                  What we do ↓
                </a>
              </div>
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
      <section className="section what intro" aria-labelledby="intro">
        <div className="sectionHead">
          <span className="kicker">Creating what’s next</span>
          <h2 id="intro">
            Stories. Technology. Experiences<span>.</span>
          </h2>
        </div>
        <div className="introCopy">
          <p className="introLead">
            We bring imagination to life through filmmaking, artificial intelligence, immersive experiences and emerging technologies.
          </p>
          <p>
            Morph is a creative technology and experience engineering company based in Bengaluru, India, working with brands and enterprises worldwide.
          </p>
          <p>
            From cinematic AI films to intelligent applications and fully integrated experience centres, we conceptualise, design, develop and build solutions that transform how businesses communicate, engage and connect.
          </p>
          <p className="strong">One team. From imagination to implementation.</p>
          <dl className="stats">
            {[["2009", "Since"], ["1,000+", "Projects"], ["100+", "Brands"]].map(([n, l]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section" id="services">
        <div className="bar">
          <div className="sectionHead">
            <span className="kicker">What we do</span>
            <h2>
              Three verticals<span>.</span>
            </h2>
          </div>
        </div>
        <div className="verticals">
          {services.map((v, i) => (
            <article key={v.slug}>
              <a className="vHead" href={sitePath("/" + v.slug + "/")}>
                <div className="crop">
                  <img src={sitePath("/stills/" + v.image + ".webp")} loading="lazy" alt="" />
                </div>
                <em className="num">0{i + 1} / 0{services.length}</em>
                <h3>
                  {v.name} <span aria-hidden="true">↗</span>
                </h3>
                <p>
                  <strong>{v.title}</strong> {v.line}.
                </p>
                <span className="lineLink">Explore →</span>
              </a>
            </article>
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
            All case studies ↗
          </a>
        </div>
        <div className="grid3">
          {["wipro-silicon-valley-innovation-centre", "baxter-experiences", "etihad-etihad-guest"].map((slug) => projects.find((p) => p.slug === slug)!).map((p) => (
            <WorkCard p={p} key={p.slug} />
          ))}
        </div>
      </section>
      <Clients />
      <section className="section studio">
        <img
          loading="lazy"
          src={sitePath("/stills/train.webp")}
          alt="A fighter cockpit simulator facing a curved panoramic display"
        />
        <div>
          <span className="kicker">Why Morph?</span>
          <h2>
            Creativity backed
            <br />
            by engineering.
          </h2>
          <p>
            We are filmmakers, designers, storytellers, software developers, technologists and experience engineers working as one integrated team. Our strength lies in connecting disciplines that traditionally operate independently.
          </p>
          <p>
            <strong>We don’t just imagine possibilities. We build them.</strong>
          </p>
          <p>
            With experience across technology, banking and financial services, healthcare, pharmaceuticals, manufacturing, aerospace, automotive, retail and hospitality, we understand how to translate complex ideas into meaningful experiences.
          </p>
          <p>
            <strong>One partner. Multiple disciplines. Limitless possibilities.</strong>
          </p>
          <a className="lineLink" href={sitePath("/about/")}>
            Meet Morph ↗
          </a>
        </div>
      </section>
      <section className="section">
        <span className="kicker">How we work</span>
        <h2>
          From imagination to implementation<span>.</span>
        </h2>
        <ol className="steps">
          {["Strategy", "Concept", "Design", "Content", "Technology", "Build"].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section className="section">
        <div className="bar">
          <div className="sectionHead">
            <span className="kicker">Emerging technology</span>
            <h2>
              Twelve technologies<span>.</span>
            </h2>
          </div>
          <a className="lineLink" href={sitePath("/emerging-technologies/")}>
            See all 12 ↗
          </a>
        </div>
        <ul className="tags">
          {technologies.map(([name]) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
      <section className="section">
        <div className="bar">
          <div className="sectionHead">
            <span className="kicker">Explore what’s next</span>
            <h2>
                Insights<span>.</span>
            </h2>
          </div>
          <a className="lineLink" href={sitePath("/insights/")}>
            All insights ↗
          </a>
        </div>
        {["experience-centre-cost-india", "ai-or-live-action"].map((slug) => articles.find((a) => a.slug === slug)!).map((a) => (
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
      <section className="section closing">
        <span className="kicker">Creating what’s next. Together.</span>
        <h2>Let’s create what’s next.</h2>
        <p>
          Whether you are looking to produce a cinematic AI film, build a world-class experience centre, develop an intelligent application or create an immersive brand experience, Morph brings together the creative and technical expertise to make it happen.
        </p>
        <a className="pill primary" href={sitePath("/contact/")}>
          Let’s create what’s next <span>↗</span>
        </a>
      </section>
    </>
  );
}
