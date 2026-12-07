"use client";
import { sitePath } from "../lib/site";

import { useState } from "react";
import dynamic from "next/dynamic";
const InstallationCut = dynamic(() => import("./InstallationCut"), {
  ssr: false,
});
import { projects } from "../lib/content";
const stops = [projects[0], projects[1], projects[3]];
export default function Visit() {
  const [current, setCurrent] = useState(0);
  const p = stops[current];
  const [previous, setPrevious] = useState<string>();
  return (
    <section className="section visit">
      <div className="sectionHead">
        <span className="kicker">Experience centres</span>
        <h2>Inside the spaces.</h2>
      </div>
      <div className="visitGrid">
        <div className="stops" aria-label="Choose an installation">
          {stops.map((s, i) => (
            <button
              onPointerEnter={() => void import("./InstallationCut")}
              onFocus={() => void import("./InstallationCut")}
              aria-pressed={current === i}
              key={s.slug}
              onClick={() => {
                if (current !== i) {
                  setPrevious(p.image);
                  setCurrent(i);
                }
              }}
            >
              <span>{s.client}</span>
              <small>{s.place}</small>
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <div className="installationFrame">
            <img
              key={p.slug}
              src={sitePath(p.image)}
              alt={p.client + " experience centre in " + p.place}
            />
            {previous && (
              <InstallationCut key={"cut-"+p.slug} src={previous} />
            )}
          </div>
          <a
            className="lineLink"
            href={sitePath("/case-studies/" + p.slug + "/")}
          >
            Explore {p.client} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
