"use client";
import { sitePath } from "../lib/site";
import { useState } from "react";
import { projects } from "../lib/content";
import { projectCopy } from "../lib/copy";
import { Btn } from "./Blocks";

const stops = [projects[0], projects[1], projects[3]];

export default function Visit() {
  const [current, setCurrent] = useState(0);
  const p = stops[current];
  return (
    <section className="panel dark section">
      <div className="head">
        <span className="eyebrow">Experience centres</span>
        <h2 className="h2">Inside the spaces<span className="dot">.</span></h2>
      </div>
      <div className="switcher visit">
        <ol aria-label="Choose an installation">
          {stops.map((s, i) => (
            <li key={s.slug}>
              <button aria-pressed={current === i} onClick={() => setCurrent(i)}>
                <small>{s.place}</small>
                {s.client}
              </button>
            </li>
          ))}
        </ol>
        <div className="media">
          <img key={p.slug} src={sitePath(p.image)} alt={p.client + " experience centre in " + p.place} />
          <span className="chipTag">{p.client} — {p.place}</span>
        </div>
        <div className="copy" aria-live="polite">
          <h3>{projectCopy[p.slug].title}</h3>
          <p>{projectCopy[p.slug].body}</p>
          <Btn href={"/case-studies/" + p.slug + "/"} tone="light">Explore the installations</Btn>
        </div>
      </div>
    </section>
  );
}
