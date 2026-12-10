import { sitePath } from "../../../lib/site";
import { notFound } from "next/navigation";
import { projects, services, enquiry, positioning } from "../../../lib/content";
import { WorkCard } from "../../../components/Work";
type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function find(params: Params["params"]) {
  const { slug } = await params;
  return projects.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Params) {
  const p = await find(params);
  return {
    title: p.client + " — " + p.scope,
    description: p.scope + " project for " + p.client + " in " + p.place,
    alternates: { canonical: "/case-studies/" + p.slug + "/" },
    openGraph: { images: [p.image] },
  };
}
export default async function Case({ params }: Params) {
  const p = await find(params);
  const s = services.find((x) => x.slug === p.service)!;
  return (
    <>
      <section className="splitHero">
        <div>
          <a className="kicker" href={sitePath("/case-studies/")}>
            ← Project archive
          </a>
          <h1>{p.client}</h1>
          {positioning[p.slug] && <p className="lede">{positioning[p.slug]}</p>}
          <p>
            {p.scope} · {p.place}
          </p>
          <a
            className="pill primary"
            href={"https://www.youtube.com/watch?v=" + p.video}
          >
            Watch project film ↗
          </a>
        </div>
        <img
          style={{ viewTransitionName: "case-" + p.slug }}
          src={sitePath(p.image)}
          alt={p.client + " project still"}
        />
      </section>
      <section className="section what">
        <h2>
          Project notes<span>.</span>
        </h2>
        <div>
          <dl className="facts">
            {[
              ["Client", p.client],
              ["Location", p.place],
              ["Project", p.scope],
              ["Discipline", s.name],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a className="lineLink" href={sitePath(enquiry(s.slug, p.client))}>
            Discuss a similar project ↗
          </a>
        </div>
      </section>
      <section className="section">
        <h2>
          Related work<span>.</span>
        </h2>
        <div className="grid3">
          {projects
            .filter((x) => x.slug !== p.slug && x.service === p.service)
            .slice(0, 3)
            .map((x) => (
              <WorkCard p={x} key={x.slug} />
            ))}
        </div>
      </section>
    </>
  );
}
