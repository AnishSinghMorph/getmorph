"use client";
import { useEffect, useRef } from "react";

// Horizontal method cards: native scroll with snap, plus mouse drag and a progress bar.
export default function Method({ steps }: { steps: [string, string, string?][] }) {
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = track.current!;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 1;
      bar.current?.style.setProperty("--p", String(0.15 + p * 0.85));
    };
    let down = false, moved = false, x0 = 0, s0 = 0;
    const press = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft;
    };
    const drag = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4) { moved = true; el.classList.add("dragging"); }
      el.scrollLeft = s0 - dx;
    };
    const release = () => {
      if (!down) return;
      down = false;
      el.classList.remove("dragging");
      if (moved) {
        // Settle on the nearest card once the drag ends.
        const card = el.firstElementChild as HTMLElement | null;
        const w = card ? card.offsetWidth + 8 : 1;
        el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: "smooth" });
      }
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("pointerdown", press);
    addEventListener("pointermove", drag);
    addEventListener("pointerup", release);
    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("pointerdown", press);
      removeEventListener("pointermove", drag);
      removeEventListener("pointerup", release);
    };
  }, []);
  return (
    <>
      <ol className="track" ref={track} tabIndex={0} aria-label="Studio method" data-lenis-prevent-wheel>
        {steps.map(([title, body, meta], i) => (
          <li className="step" key={title}>
            <span className="n">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span>{meta ?? String(steps.length).padStart(2, "0")}</span>
            </span>
            <h3>{title}</h3>
            {body && <p>{body}</p>}
          </li>
        ))}
      </ol>
      <div className="dragBar mono" aria-hidden="true">
        <span>←</span>
        <span>Drag or scroll</span>
        <span className="bar"><i ref={bar} /></span>
        <span>→</span>
      </div>
    </>
  );
}
