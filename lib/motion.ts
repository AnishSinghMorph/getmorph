import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function startMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const root = document.querySelector("main");
  if (!root) return;
  const media = gsap.matchMedia();
  media.add("(hover: hover) and (pointer: fine)", () => {
    const scroll = new Lenis({
      lerp: 0.13,
      syncTouch: false,
      prevent: (node) =>
        node.matches("dialog,textarea,select,.popover,[data-lenis-prevent]"),
    });
    const tick = (time: number) => scroll.raf(time * 1000);
    scroll.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    const syncDialog = () => {
      if (document.querySelector("dialog[open]")) scroll.stop();
      else scroll.start();
    };
    const observer = new MutationObserver(syncDialog);
    root
      .querySelectorAll("dialog")
      .forEach((d) =>
        observer.observe(d, { attributes: true, attributeFilter: ["open"] }),
      );
    syncDialog();
    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      scroll.destroy();
    };
  });
  const scene = gsap.context(() => {
    const masthead = root.querySelector(".masthead");
    if (masthead) {
      gsap.from(masthead.querySelectorAll(".mastTitle, .mastCopy"), {
        y: 20,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });
    }
    const frame = root.querySelector(".reelFrame");
    if (frame) {
      gsap.fromTo(
        frame,
        { clipPath: "inset(0% 3.5% 0% 3.5%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top 52%",
            end: "top 5%",
            scrub: true,
          },
        },
      );
    }
    // Keep all copy visible during enhancement, including deep links and restored scroll positions.
    root.querySelectorAll(".splitHero > img, .studio > img").forEach((img) => {
      gsap.from(img, {
        clipPath: "inset(0% 0% 9% 0%)",
        duration: 0.74,
        ease: "power3.out",
        scrollTrigger: { trigger: img, start: "top 98%", once: true },
        clearProps: "clipPath",
      });
    });
    root
      .querySelectorAll(
        ".sectionHead, .bar, .storyRow, .prose section, .bigLink, .steps",
      )
      .forEach((node) => {
        gsap.from(node, {
          y: 16,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 96%", once: true },
          clearProps: "transform",
        });
      });
    root.querySelectorAll(".grid3").forEach((grid) => {
      const cards = Array.from(grid.children).slice(0, 3);
      if (cards.length)
        gsap.from(cards, {
          y: 20,
          stagger: 0.065,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: { trigger: grid, start: "top 95%", once: true },
          clearProps: "transform",
        });
    });
  }, root);
  return () => {
    scene.revert();
    media.revert();
  };
}
