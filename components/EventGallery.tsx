"use client";
import { sitePath } from "../lib/site";

import { useState, useRef } from "react";
import content from "../lib/collections.json";
export default function EventGallery() {
  const [filter, setFilter] = useState("all"),
    [index, setIndex] = useState(0);
  const gallery = content.gallery.filter(
    (g) => filter === "all" || g.category === filter,
  );
  const current = gallery[index];
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section className="section" id="fabrication">
      <h2>Inside the installations.</h2>
      <div className="filters">
        {[...new Set(["all", ...content.gallery.map((x) => x.category)])].map(
          (cat) => (
            <button
              key={cat}
              aria-pressed={cat === filter}
              onClick={() => {
                setFilter(cat);
                setIndex(0);
              }}
            >
              {cat === "all" ? "All" : cat[0].toUpperCase() + cat.slice(1)}
            </button>
          ),
        )}
      </div>
      <div className="grid3 catalogue">
        {gallery.map((g, i) => (
          <button
            className="galleryItem"
            key={g.image}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <img src={sitePath(g.image)} loading="lazy" alt={g.alt} />
            <strong>{g.title}</strong>
            <small>{g.place}</small>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Installation photograph">
        <div className="player">
          <div>
            <strong>{current.title}</strong>
            <button onClick={() => dialog.current?.close()}>Close ×</button>
          </div>
          <img src={sitePath(current.image)} alt={current.alt} />
          <div>
            <button
              onClick={() =>
                setIndex((index + gallery.length - 1) % gallery.length)
              }
            >
              ← Previous
            </button>
            <button onClick={() => setIndex((index + 1) % gallery.length)}>
              Next →
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
