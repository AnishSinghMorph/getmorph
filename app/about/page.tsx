import { about as s, home } from "../../lib/copy";
import { PageHero, Head, Eyebrow, Title, Btn, Closing } from "../../components/Blocks";
import Clients from "../../components/Clients";

export const metadata = {
  title: "About Morph Digital Solutions in Bengaluru",
  description: s.lede,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="Studio" image="/stills/work-2.webp" alt="Visitors exploring an interactive display at RMZ Ecoworld" chip="Morph Digital Solutions" />
      <section className="section tight">
        <Head eyebrow="Studio" title="The studio in numbers" />
        <dl className="stats light">
          {home.stats.map(([n, l]) => (
            <div key={l}><dt className="mono">{l}</dt><dd data-count>{n}</dd></div>
          ))}
        </dl>
      </section>
      <section className="panel dark section">
        <Head title="What makes us different" />
        <div className="groupGrid three">
          {s.different.map(([h, p], i) => (
            <div key={h}>
              <span className="mono"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <div><h3>{h}</h3><p>{p}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="section tight twoCol">
        <div><Title text="The people behind the possibilities" split /></div>
        <ul className="tagCloud" style={{ alignContent: "start" }}>
          {s.people.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>
      <section className="panel sand section intro">
        <div className="left"><Eyebrow>Where we work</Eyebrow></div>
        <div className="right" data-reveal>
          <p className="statement">{s.where}</p>
        </div>
      </section>
      <section className="section tight twoCol">
        <div><Title text="Industries" split /></div>
        <ul className="tagCloud" style={{ alignContent: "start" }}>
          {s.industries.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>
      <section className="section tight twoCol">
        <div><Title text="The work speaks" split /></div>
        <div style={{ display: "grid", gap: 24, justifyItems: "start" }}>
          <p className="statement">{s.work}</p>
          <Btn href="/case-studies/">Open the work archive</Btn>
        </div>
      </section>
      <section className="partners" style={{ paddingTop: 0 }}>
        <Head eyebrow="Our partners" title="Good ideas travel" />
        <Clients />
      </section>
      <Closing title={s.closing.title} cta={s.closing.cta} />
    </>
  );
}
