"use client";
import { useState } from "react";
import { sitePath } from "../lib/site";
import { disciplines } from "../lib/copy";
import { Btn } from "./Blocks";

export default function ServiceSwitcher() {
  const [i, setI] = useState(0);
  const d = disciplines[i];
  return (
    <div className="switcher">
      <ol aria-label="Disciplines">
        {disciplines.map((x, n) => (
          <li key={x.slug}>
            <button aria-pressed={i === n} onClick={() => setI(n)} onPointerEnter={() => setI(n)}>
              <small>{String(n + 1).padStart(2, "0")}</small>
              {x.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="media">
        <img key={d.slug} src={sitePath("/stills/" + d.image + ".webp")} alt={d.name + " portfolio still"} />
        <span className="chipTag">{String(i + 1).padStart(2, "0")} — {d.name}</span>
      </div>
      <div className="copy" aria-live="polite">
        <h3>{d.title}<span>.</span></h3>
        <p>{d.body}</p>
        <ul className="chips">
          {d.tags.map((t) => <li className="chipTag line" key={t}>{t}</li>)}
        </ul>
        <Btn href={"/" + d.slug + "/"}>{d.cta}</Btn>
      </div>
    </div>
  );
}
