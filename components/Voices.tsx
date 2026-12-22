import { sitePath } from "../lib/site";
import { projects } from "../lib/content";
import { projectCopy } from "../lib/copy";
import { Btn } from "./Blocks";

// Two rows of real project stories drifting in opposite directions.
// ponytail: project descriptions stand in until approved client testimonials exist; swap the data, keep the layout.
const rows = [projects.slice(0, 12), projects.slice(12)];

function Card({ p, hidden }: { p: (typeof projects)[number]; hidden: boolean }) {
  const c = projectCopy[p.slug];
  return (
    <li aria-hidden={hidden || undefined}>
      <a className="voice" href={sitePath("/case-studies/" + p.slug + "/")} tabIndex={hidden ? -1 : undefined}>
        <p>{c.body}</p>
        <span className="voiceFoot">
          <img src={sitePath(p.image)} alt="" loading="lazy" width="64" height="64" />
          <span>
            <b>{p.client}</b>
            <small>{p.scope}, {p.place}</small>
          </span>
          <span className="mono voiceTag">{c.title}</span>
        </span>
      </a>
    </li>
  );
}

export default function Voices() {
  return (
    <section className="voices">
      <div className="voicesHead">
        <div>
          <span className="eyebrow">Selected work</span>
          <h2 className="h1">The work speaks<span className="dot">.</span></h2>
        </div>
        <Btn href="/contact/" tone="light">Let’s talk</Btn>
      </div>
      {rows.map((row, r) => (
        <div className={"voiceRow" + (r ? " reverse" : "")} key={r}>
          <ul>
            {[0, 1].map((copy) => row.map((p) => <Card key={copy + p.slug} p={p} hidden={copy === 1} />))}
          </ul>
        </div>
      ))}
    </section>
  );
}
