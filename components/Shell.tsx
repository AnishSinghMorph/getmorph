"use client";
import { sitePath } from "../lib/site";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, footer } from "../lib/copy";

const Spark = () => (
  <svg className="spark" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M10.6 0h2.8v8.6l6.1-6.1 2 2-6.1 6.1H24v2.8h-8.6l6.1 6.1-2 2-6.1-6.1V24h-2.8v-8.6l-6.1 6.1-2-2 6.1-6.1H0v-2.8h8.6L2.5 4.5l2-2 6.1 6.1z" />
  </svg>
);

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [top, setTop] = useState(true);
  const isHome = path === "/" || path === sitePath("/");
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setTop(y < 60);
      if (y > 240 && y > last + 4) setHide(true);
      else if (y < last - 4) setHide(false);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  const here = (url: string) => (path?.startsWith(sitePath(url)) || path?.startsWith(url) ? "page" : undefined);
  return (
    <>
      <header className={"nav" + (hide && !open ? " hide" : "") + (isHome && top && !open ? "" : " solid")}>
        <a className="logo" href={sitePath("/")} aria-label="Morph home">
          <Spark />
          <img src={sitePath("/wordmark.svg")} width="83" height="19" alt="Morph" />
        </a>
        <nav aria-label="Main navigation" className="navLinks">
          {nav.map(([name, url]) => (
            <a key={url} href={sitePath(url)} aria-current={here(url)}>
              {name}
            </a>
          ))}
        </nav>
        <div className="navEnd">
          <a className="btn light" href={sitePath("/contact/")}>
            Let’s talk
            <span className="arr" aria-hidden="true"><i>↗</i><i>↗</i></span>
          </a>
          <button className="menuBtn" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}>
            {open ? "Close menu" : "Menu"}
          </button>
        </div>
      </header>
      {open && (
        <div className="sheet" id="sheet">
          <span className="label">Explore Morph</span>
          <nav aria-label="Mobile navigation">
            {[["Home", "/"] as const, ...nav, ["Contact", "/contact/"] as const].map(([name, url]) => (
              <a key={url} href={sitePath(url)}>
                {name}<span>.</span>
              </a>
            ))}
          </nav>
          <a className="btn orange" href={sitePath("/contact/")}>
            Let’s talk
            <span className="arr" aria-hidden="true"><i>↗</i><i>↗</i></span>
          </a>
        </div>
      )}
    </>
  );
}

function Themes() {
  const [theme, setTheme] = useState("system");
  useEffect(() => {
    try { setTheme(localStorage.getItem("morph-theme") || "system"); } catch {}
  }, []);
  return (
    <div className="themes" role="group" aria-label="Appearance">
      {["system", "light", "dark"].map((t) => (
        <button
          key={t}
          aria-pressed={theme === t}
          onClick={() => {
            document.documentElement.dataset.theme = t;
            try { localStorage.setItem("morph-theme", t); } catch {}
            setTheme(t);
          }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footHead">
        <div className="footMark" aria-hidden="true">
          <img src={sitePath("/wordmark.svg")} alt="" width="1200" height="276" />
          <sup>®</sup>
        </div>
        <div className="contactLines">
          <a href="mailto:hello@getmorph.com">hello@getmorph.com</a>
          <a href="tel:+917568756800">+91 7568 7568 00</a>
        </div>
      </div>
      <div className="footTop">
        <div className="about">
          <h2>{footer.title}</h2>
          <b>{footer.company}</b>
          <span>{footer.line}</span>
          <span>{footer.where}</span>
          <a className="btn light" href={sitePath("/contact/")}>
            Let’s talk
            <span className="arr" aria-hidden="true"><i>↗</i><i>↗</i></span>
          </a>
        </div>
        <div className="footCols">
          {footer.columns.map(([label, links]) => (
            <div key={label}>
              <span className="label">{label}</span>
              {links.map(([name, url]) => (
                <a key={url} href={sitePath(url)}>{name}</a>
              ))}
            </div>
          ))}
          <div>
            <span className="label">Socials</span>
            {footer.socials.map(([name, url]) => (
              <a key={url} href={url}>{name}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="footBar">
        <span>© Morph Digital Solutions</span>
        <a href={sitePath("/privacy/")}>Privacy notice</a>
        <Themes />
      </div>
    </footer>
  );
}
