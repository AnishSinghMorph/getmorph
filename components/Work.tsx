import { sitePath } from "../lib/site";
import { Project } from "../lib/content";
export function WorkCard({ p }: { p: Project }) {
  return (
    <a className="workCard" href={sitePath("/case-studies/" + p.slug + "/")}>
      <div className="crop">
        <img
          style={{ viewTransitionName: "case-" + p.slug }}
          loading="lazy"
          src={sitePath(p.image)}
          alt={p.client + " — " + p.scope}
        />
      </div>
      <div className="cardTitle">
        <h3>{p.client}</h3>
        <span aria-hidden="true">↗</span>
      </div>
      <small>
        {p.scope} · {p.place}
      </small>
    </a>
  );
}
