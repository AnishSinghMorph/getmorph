"use client";
import { useState } from "react";
import { sitePath } from "../lib/site";
import { disciplines, homeZ } from "../lib/copy";

// Numbered rows; the active one opens to show its copy, tags and a taller image.
export default function ServiceSwitcher() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="svc">
      {homeZ.services.items.map(([name, body, tags], n) => {
        const d = disciplines[n];
        return (
        <li key={d.slug} className={open === n ? "on" : undefined} onPointerEnter={() => setOpen(n)}>
          <div className="svcText">
            <button aria-expanded={open === n} aria-controls={"svc-" + n} onClick={() => setOpen(n)}>
              <span className="num">{String(n + 1).padStart(2, "0")}</span>
              <h3>{name}</h3>
            </button>
            <div className="svcBody" id={"svc-" + n}>
              <div>
                <p>{body}</p>
                <span className="capLabel">Capabilities</span>
                <ul className="chips">
                  {tags.map((t) => <li className="chipTag dark" key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
          </div>
          <div className="svcImg">
            <img src={sitePath("/stills/" + d.image + ".webp")} alt={name + " portfolio still"} loading="lazy" />
          </div>
        </li>
        );
      })}
    </ol>
  );
}
