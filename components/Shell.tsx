"use client";
import { sitePath } from "../lib/site";

import { useEffect, useRef, useState } from "react";
import { verticals } from "../lib/content";

const nav = [
  ["Case studies", "/case-studies/"],
  ["Emerging tech", "/emerging-technologies/"],
  ["Insights", "/insights/"],
  ["About", "/about/"],
];
export function Header() {
  const [panel, setPanel] = useState("");
  const [theme, setTheme] = useState("system");
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    try {
      setTheme(localStorage.getItem("morph-theme") || "system");
    } catch {}
  }, []);
  useEffect(() => {
    if (!panel) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel("");
        trigger.current?.focus();
      }
    };
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setPanel("");
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [panel]);
  function toggle(id: string, button: HTMLButtonElement) {
    trigger.current = button;
    setPanel(panel === id ? "" : id);
  }
  return (
    <header className="siteHead" ref={header}>
      <a className="wordmark" href={sitePath("/")} aria-label="Morph home">
        <img
          src={sitePath("/wordmark.svg")}
          width="120"
          height="28"
          alt="Morph"
        />
      </a>
      <nav aria-label="Main navigation" className="desktopNav">
        <button
          aria-expanded={panel === "services"}
          onClick={(e) => toggle("services", e.currentTarget)}
        >
          What we do <span>⌄</span>
        </button>
        {nav.map(([name, url]) => (
          <a key={url} href={sitePath(url)}>
            {name}
          </a>
        ))}
      </nav>
      <div className="headActions">
        <button
          className="themeBtn"
          aria-label="Appearance"
          aria-expanded={panel === "theme"}
          onClick={(e) => toggle("theme", e.currentTarget)}
        >
          <span aria-hidden="true">◐</span>
        </button>
        <a className="pill primary" href={sitePath("/contact/")}>
          Let’s talk <span>↗</span>
        </a>
        <button
          className="menuBtn"
          onClick={(e) => toggle("menu", e.currentTarget)}
          aria-expanded={panel === "menu"}
        >
          Menu
        </button>
      </div>
      {panel === "theme" && (
        <div className="popover appearance">
          {["system", "light", "dark"].map((t) => (
            <button
              key={t}
              aria-pressed={theme === t}
              onClick={() => {
                document.documentElement.dataset.theme = t;
                try {
                  localStorage.setItem("morph-theme", t);
                } catch {}
                setTheme(t);
                setPanel("");
                trigger.current?.focus();
              }}
            >
              {t} {theme === t ? "✓" : ""}
            </button>
          ))}
        </div>
      )}
      {(panel === "services" || panel === "menu") && (
        <nav aria-label="More navigation" className="popover navigation">
          {verticals.map((v) => (
            <div className="navGroup" key={v.name}>
              <a href={sitePath(v.href)}>
                {v.name} <span>↗</span>
              </a>
              {v.sub
                .filter(([, href]) => href !== v.href)
                .map(([name, href]) => (
                  <a className="navSub" key={href} href={sitePath(href)}>
                    {name}
                  </a>
                ))}
            </div>
          ))}
          {panel === "menu" &&
            nav.map(([n, u]) => (
              <a key={u} href={sitePath(u)}>
                {n}
              </a>
            ))}
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <a className="bigLink" href={sitePath("/contact/")}>
        Let’s talk <span>↗</span>
      </a>
      <div className="footGrid">
        <div>
          <b>MORPH</b>
          <span>Creating What’s NXT+</span>
          <span>Bengaluru, India</span>
        </div>
        <div>
          <b>What we do</b>
          <a href={sitePath("/ai-film-production/")}>Films & AI</a>
          <a href={sitePath("/experience-centers/")}>Experience Centres</a>
          <a href={sitePath("/immersive-experiences/")}>Immersive</a>
          <a href={sitePath("/interactive-applications/")}>Digital & AI Apps</a>
          <a href={sitePath("/phygital-experiences/")}>Phygital & Events</a>
        </div>
        <div>
          <b>Company</b>
          <a href={sitePath("/about/")}>About</a>
          <a href={sitePath("/case-studies/")}>Case studies</a>
          <a href={sitePath("/emerging-technologies/")}>Emerging tech</a>
          <a href={sitePath("/insights/")}>Insights</a>
          <a href={sitePath("/contact/")}>Contact</a>
        </div>
        <div>
          <b>Follow</b>
          <a href="https://www.linkedin.com/company/getmorph/">LinkedIn</a>
          <a href="https://www.youtube.com/@illuminum_media">YouTube</a>
          <a href="https://www.instagram.com/morph.digital.solutions/">Instagram</a>
        </div>
      </div>
      <div className="footGrid">
        <b>Morph Digital Solutions</b>
        <div>
          <a href={sitePath("/about/")}>Bengaluru studio</a>
          <a href="mailto:hello@getmorph.com">hello@getmorph.com</a>
          <a href="tel:+917568756800">+91 7568 7568 00</a>
        </div>
        <div>
          <a href={sitePath("/media/")}>LED catalogue</a>
          <a href={sitePath("/warranty/")}>Warranty &amp; support</a>
          <a href={sitePath("/concept/")}>Illuminum</a>
        </div>
        <div>
          <a href={sitePath("/uae/")}>Morph UAE</a>
          <a href={sitePath("/aero-show-experience/")}>Aero show</a>
          <a href={sitePath("/privacy/")}>Privacy</a>
        </div>
      </div>
    </footer>
  );
}
