"use client";
import { flushSync } from "react-dom";
import { useState, useEffect } from "react";
import { services, projects } from "../lib/content";
import { WorkCard } from "./Blocks";
export default function Archive() {
  const [filter, setFilter] = useState("");
  useEffect(() => {
    const read = () => {
      const v = new URLSearchParams(location.search).get("service");
      setFilter(services.some((s) => s.slug === v) ? v! : "");
    };
    read();
    addEventListener("popstate", read);
    return () => removeEventListener("popstate", read);
  }, []);
  const filtered = projects.filter((p) => !filter || p.service === filter);
  return (
    <>
      <div className="filters" aria-label="Filter projects">
        {[{ slug: "", short: "All" }, ...services].map((s) => (
          <button
            key={s.slug}
            aria-pressed={filter === s.slug}
            onClick={() => {
              if (filter !== s.slug) {
                history.pushState(
                  null,
                  "",
                  location.pathname + (s.slug ? "?service=" + s.slug : ""),
                );
                const apply = () => flushSync(() => setFilter(s.slug));
                if (
                  document.startViewTransition &&
                  matchMedia("(prefers-reduced-motion: no-preference)").matches
                ) {
                  document.startViewTransition(apply);
                } else apply();
              }
            }}
          >
            {s.short}
          </button>
        ))}
      </div>
      <p className="count" aria-live="polite">
        {filtered.length} projects
      </p>
      <div className="cards">
        {filtered.map((p) => (
          <WorkCard p={p} key={p.slug} />
        ))}
      </div>
    </>
  );
}
