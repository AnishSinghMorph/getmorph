"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");
    let generation = 0;
    let stop: (() => void) | undefined;
    function sync() {
      const version = ++generation;
      stop?.();
      stop = undefined;
      if (preference.matches) {
        import("../lib/motion").then(({ startMotion }) => {
          if (version === generation) stop = startMotion();
        });
      }
    }
    sync();
    preference.addEventListener("change", sync);
    return () => {
      generation++;
      stop?.();
      preference.removeEventListener("change", sync);
    };
  }, [path]);
  return null;
}
