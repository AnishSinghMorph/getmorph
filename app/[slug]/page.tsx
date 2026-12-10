import { sitePath } from "../../lib/site";
import { notFound } from "next/navigation";
import { services, projects, articles, enquiry } from "../../lib/content";
import { servicePages } from "../../lib/specialties";
import { absoluteUrl } from "../../lib/seo";
import { Breadcrumbs, StructuredData } from "../../components/StructuredData";
import Visit from "../../components/Visit";
import { WorkCard } from "../../components/Work";
type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}
async function find(params: Params["params"]) {
  const { slug } = await params;
  return servicePages.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Params) {
  const s = await find(params);
  return {
    title: s.name,
    description: s.description,
    alternates: { canonical: absoluteUrl("/" + s.slug + "/") },
  };
}
export default async function Service({ params }: Params) {
  const s = (await find(params)) as Awaited<ReturnType<typeof find>> & { intro?: string[]; proof?: string[]; proofTitle?: string; reading?: string[] };
  // A named proof list (from the wireframe) leads; the rest of the discipline's archive follows.
  const named = (s.proof ?? []).map((slug) => projects.find((p) => p.slug === slug)!);
  const related = [...named, ...projects.filter((p) => p.service === s.parent && !named.includes(p))];
  const intro = s.slug === s.parent && s.intro ? s.intro : [s.description];
  const reading = (s.reading ?? []).map((slug) => articles.find((a) => a.slug === slug)!);
  return (
    <>
      <Breadcrumbs items={[[s.name, "/" + s.slug + "/"]]} />
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.description, url: absoluteUrl("/" + s.slug + "/"), provider: { "@id": absoluteUrl("/#organization") } }} />
      <section className="splitHero">
        <div>
          <span className="kicker">{s.title}</span>
          <h1>{s.name}</h1>
          {intro.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <a className="pill primary" href={sitePath(enquiry(s.parent, s.parent === s.slug ? undefined : s.name))}>
            Discuss a project ↗
          </a>
        </div>
        <img
          src={sitePath("/stills/" + s.image + ".webp")}
          alt={services.find(p => p.slug === s.parent)!.name + " portfolio still"}
        />
      </section>
      <section className="section what">
        <div className="sectionHead">
          <span className="kicker">Capabilities</span>
          <h2>
            What we deliver<span>.</span>
          </h2>
        </div>
        <div>
        <ul className="typeList">
          {s.capabilities.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        {"outro" in s && <p className="lede wide">{s.outro}</p>}
        </div>
      </section>
      {s.slug === "experience-centers" && <Visit />}
      {servicePages.some(page => page.parent === s.parent && page.slug !== s.slug) && (
        <section className="section">
          <h2>Explore this discipline.</h2>
          {servicePages.filter(page => page.parent === s.parent && page.slug !== s.slug).map(page => (
            <a className="storyRow" key={page.slug} href={sitePath("/" + page.slug + "/")}><strong>{page.name}</strong><b aria-hidden="true">↗</b></a>
          ))}
        </section>
      )}
      <section className="section">
        <div className="bar">
          <h2>
            {s.proofTitle ?? "Related studio work"}<span>.</span>
          </h2>
          <a href={sitePath("/case-studies/?service=" + s.parent)}>
            View archive ↗
          </a>
        </div>
        <div className="grid3">
          {related.slice(0, Math.max(3, named.length)).map((p) => (
            <WorkCard p={p} key={p.slug} />
          ))}
        </div>
      </section>
      <section className="section">
        <span className="kicker">Process</span>
        <h2>{s.stages.join(". ") === "Concept. Content. Technology. Design. Build" ? "Concept. Content. Technology. Design. Build." : "From brief to delivery."}</h2>
        <ol className="steps">
          {s.stages.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
      <section className="section studio">
        <div>
          <span className="kicker">Why work with Morph?</span>
          <h2>One partner. Multiple disciplines.</h2>
        </div>
        <p>
          Filmmakers, designers, software developers and experience engineers work on your brief as one team, from concept and content through technology, build and handover. Projects span technology, banking, healthcare, manufacturing, aerospace, automotive and retail.
        </p>
      </section>
      {reading.length > 0 && (
        <section className="section">
          <span className="kicker">Related reading</span>
          {reading.map((a) => (
            <a className="storyRow" key={a.slug} href={sitePath("/insights/" + a.slug + "/")}>
              <span>{a.topic}</span>
              <strong>{a.title}</strong>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </section>
      )}
      {s.related && (
        <section className="section">
          <span className="kicker">Explore related solutions</span>
          {s.related.map((slug) => services.find((r) => r.slug === slug)!).map((r) => (
            <a className="storyRow" key={r.slug} href={sitePath("/" + r.slug + "/")}>
              <span>{r.line}</span>
              <strong>{r.name}</strong>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </section>
      )}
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
