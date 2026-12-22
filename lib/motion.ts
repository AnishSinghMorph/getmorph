import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Split a headline into word masks once; the text stays readable if motion never runs.
function split(el: Element) {
  if (el.querySelector(".w")) return el.querySelectorAll(".w > span");
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent!.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return void frag.append(part);
          const w = document.createElement("span");
          w.className = "w";
          const inner = document.createElement("span");
          inner.textContent = part;
          w.append(inner);
          frag.append(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && !(child as Element).classList.contains("w")) {
        const el = child as HTMLElement;
        if (el.classList.contains("dot")) {
          el.classList.add("w");
          el.innerHTML = "<span>" + el.innerHTML + "</span>";
        } else walk(el);
      }
    });
  };
  walk(el);
  return el.querySelectorAll(".w > span");
}

export function startMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const root = document.querySelector("main");
  if (!root) return;
  const media = gsap.matchMedia();
  media.add("(hover: hover) and (pointer: fine)", () => {
    const scroll = new Lenis({
      lerp: 0.12,
      syncTouch: false,
      prevent: (node) => node.matches("dialog,textarea,select,.track,[data-lenis-prevent]"),
    });
    const tick = (time: number) => scroll.raf(time * 1000);
    scroll.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const observer = new MutationObserver(() => (document.querySelector("dialog[open]") ? scroll.stop() : scroll.start()));
    root.querySelectorAll("dialog").forEach((d) => observer.observe(d, { attributes: true, attributeFilter: ["open"] }));
    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      scroll.destroy();
    };
  });
  const scene = gsap.context(() => {
    const vh = innerHeight;
    root.querySelectorAll("[data-split]").forEach((el) => {
      const words = split(el);
      const inView = el.getBoundingClientRect().top < vh;
      gsap.from(words, {
        yPercent: 110,
        duration: 1,
        stagger: 0.06,
        ease: "expo.out",
        delay: inView ? 0.15 : 0,
        scrollTrigger: inView ? undefined : { trigger: el, start: "top 90%", once: true },
      });
    });
    root.querySelectorAll("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
        clearProps: "transform,opacity",
      });
    });
    root.querySelectorAll(".rows, .groupGrid, .tiles, .stats, .tagCloud, .faq, .facts").forEach((group) => {
      gsap.from(group.children, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 92%", once: true },
        clearProps: "transform,opacity",
      });
    });
    root.querySelectorAll("[data-parallax]").forEach((frame) => {
      const img = frame.querySelector("img, video");
      if (!img) return;
      gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
        yPercent: 6, scale: 1.14, ease: "none",
        scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    root.querySelectorAll(".heroMedia").forEach((frame) => {
      gsap.fromTo(frame, { clipPath: "inset(6% 4% 0% 4% round 18px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none",
        scrollTrigger: { trigger: frame, start: "top 95%", end: "top 30%", scrub: true },
      });
    });
    root.querySelectorAll("[data-count]").forEach((el) => {
      const raw = el.textContent || "";
      const n = parseInt(raw.replace(/\D/g, ""), 10);
      if (!n) return;
      const fmt = (v: number) => raw.replace(/[\d,]+/, n >= 1000 && raw.includes(",") ? Math.round(v).toLocaleString("en-IN") : String(Math.round(v)));
      const state = { v: n > 1900 && n < 2100 ? 1990 : 0 };
      gsap.to(state, {
        v: n, duration: 1.6, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        onUpdate: () => { el.textContent = fmt(state.v); },
        onComplete: () => { el.textContent = raw; },
      });
    });
    const hero = root.querySelector(".hero");
    if (hero) {
      gsap.from(hero.querySelectorAll(".heroSide > *, .heroRow, .eyebrow"), { y: 24, opacity: 0, duration: 1, stagger: 0.08, delay: 0.35, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(hero.querySelector(".heroMark img"), { yPercent: 60, duration: 1.4, delay: 0.2, ease: "expo.out", clearProps: "transform" });
      gsap.to(hero.querySelector(".heroMark"), { yPercent: 30, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    }
  }, root);
  return () => {
    scene.revert();
    media.revert();
  };
}
