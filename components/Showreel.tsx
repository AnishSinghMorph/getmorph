"use client";
import { sitePath } from "../lib/site";

import { useRef, useState } from "react";
export default function Showreel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button
        className="reel"
        onClick={() => {
          dialog.current?.showModal();
          setPlaying(true);
        }}
      >
        <span className="disc" aria-hidden="true">
          ▶
        </span>
        <span>
          Play showreel<small>02 MIN 23 SEC</small>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Morph studio showreel"
        onClose={() => setPlaying(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="player">
          <div>
            <b>Studio showreel</b>
            <button onClick={() => dialog.current?.close()} autoFocus>
              Close ×
            </button>
          </div>
          {playing && (
            <video
              src={sitePath("/films/morph-showreel.mp4")}
              controls
              autoPlay
              playsInline
              aria-label="Morph studio showreel"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
