import { sitePath } from "../../lib/site";
import { notFound } from "next/navigation";
import { services, projects, enquiry } from "../../lib/content";
import Visit from "../../components/Visit";
import { WorkCard } from "../../components/Work";
type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
async function find(params: Params["params"]) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Params) {
  const s = await find(params);
  return {
    title: s.name,
    description: s.description,
    alternates: { canonical: "/" + s.slug + "/" },
  };
}
export default async function Service({ params }: Params) {
  const s = await find(params);
  const related = projects.filter((p) => p.service === s.slug);
  return (
    <>
      <section className="splitHero">
        <div>
          <span className="kicker">{s.name}</span>
          <h1>{s.title}</h1>
          <p>{s.description}</p>
          <a className="pill primary" href={sitePath(enquiry(s.slug))}>
            Discuss a project ↗
          </a>
        </div>
        <img
          src={sitePath("/stills/" + s.image + ".webp")}
          alt={s.name + " from the Morph archive"}
        />
      </section>
      <section className="section what">
        <div className="sectionHead">
          <span className="kicker">Capabilities</span>
          <h2>
            What we deliver<span>.</span>
          </h2>
        </div>
        <ul className="typeList">
          {s.capabilities.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
      {s.slug === "experience-centers" && <Visit />}
      <section className="section">
        <div className="bar">
          <h2>
            Selected work<span>.</span>
          </h2>
          <a href={sitePath("/case-studies/?service=" + s.slug)}>
            View archive ↗
          </a>
        </div>
        <div className="grid3">
          {related.slice(0, 3).map((p) => (
            <WorkCard p={p} key={p.slug} />
          ))}
        </div>
      </section>
      <section className="section">
        <span className="kicker">Process</span>
        <h2>From brief to delivery.</h2>
        <ol className="steps">
          {s.stages.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
      {s.slug === "experience-centers" && (
        <section className="section">
          <h2>Planning your centre.</h2>
          <details>
            <summary>Can an existing space be upgraded?</summary>
            <p>
              We assess the room, existing infrastructure and visitor journey to
              identify suitable changes.
            </p>
          </details>
          <details>
            <summary>Can Morph deliver the full installation?</summary>
            <p>
              Our team covers strategy, design, content, software and
              integration. The agreed scope defines delivery and handover.
            </p>
          </details>
        </section>
      )}
      {s.slug === "ai-film-production" && (
        <section className="section">
          <h2>Production questions.</h2>
          <details>
            <summary>Can a production combine AI and live action?</summary>
            <p>
              Yes. We choose the technique shot by shot around the brief and the
              visual direction.
            </p>
          </details>
          <details>
            <summary>How is a film priced?</summary>
            <p>
              Scope, shot complexity, formats and deliverables determine the
              estimate.
            </p>
          </details>
        </section>
      )}
    </>
  );
}
