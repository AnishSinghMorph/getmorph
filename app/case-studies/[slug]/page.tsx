import { sitePath } from "../../../lib/site";
import { notFound } from "next/navigation";
import { projects, services } from "../../../lib/content";
import { projectCopy } from "../../../lib/copy";
import { PageHero, Head, Btn, WorkGrid, Closing } from "../../../components/Blocks";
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
    description: projectCopy[p.slug].body,
    alternates: { canonical: "/case-studies/" + p.slug + "/" },
    openGraph: { images: [p.image] },
  };
}
export default async function Case({ params }: Params) {
  const p = await find(params);
  const c = projectCopy[p.slug];
  const s = services.find((x) => x.slug === p.service)!;
  const related = projects.filter((x) => x.slug !== p.slug && x.service === p.service).slice(0, 3).map((x) => x.slug);
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lede={c.body} name={<a href="../">← Selected work</a>}>
        <div className="btns">
          <Btn href={"https://www.youtube.com/watch?v=" + p.video} tone="orange">Watch project film</Btn>
          <Btn href={c.more[1]} tone="ghost">{c.more[0]}</Btn>
        </div>
      </PageHero>
      <figure className="heroMedia" data-parallax style={{ margin: 0 }}>
        <span className="chipTag">{p.client}</span>
        <img src={sitePath(p.image)} alt={p.client + " project still"} style={{ viewTransitionName: "case-" + p.slug }} />
      </figure>
      <section className="section tight">
        <dl className="facts">
          {[["Client", p.client], ["Location", p.place], ["Project", p.scope], ["Discipline", s.name]].map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>
      <section className="section tight">
        <Head eyebrow="Work" title="Related work" cta={["See the work", "/case-studies/?service=" + p.service]} />
        <WorkGrid slugs={related} />
      </section>
      <Closing title="What could we make together?" cta={["Discuss a similar project", "/contact/?service=" + p.service + "&project=" + encodeURIComponent(p.client)]} />
    </>
  );
}
