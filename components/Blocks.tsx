import { sitePath } from "../lib/site";
import { projects, articles, type Project } from "../lib/content";
import { projectCopy, articleCopy, type Link } from "../lib/copy";

const external = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

export function Btn({ href, children, tone = "", ...rest }: { href: string; children: React.ReactNode; tone?: string; [k: string]: unknown }) {
  return (
    <a className={("btn " + tone).trim()} href={external(href) ? href : sitePath(href)} {...rest}>
      {children}
      <span className="arr" aria-hidden="true"><i>↗</i><i>↗</i></span>
    </a>
  );
}

// Headline with the trailing full stop set in orange.
export function Title({ text, as: Tag = "h2", className = "h2", split = false }: { text: string; as?: "h1" | "h2" | "h3"; className?: string; split?: boolean }) {
  const clean = text.replace(/[.]$/, "");
  const end = /[?!]$/.test(clean) ? "" : ".";
  return (
    <Tag className={className + (split ? " split" : "")} data-split={split || undefined}>
      {clean}
      {end && <span className="dot">{end}</span>}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function PageHero({ eyebrow, title, lede, name, cta, image, alt, chip, children }: {
  eyebrow: string; title: string; lede: string; name?: React.ReactNode; cta?: Link; image?: string; alt?: string; chip?: string; children?: React.ReactNode;
}) {
  return (
    <>
      <section className="pageHero">
        <div className="top">
          <Eyebrow>{eyebrow}</Eyebrow>
          {name && <span className="mono name">{name}</span>}
        </div>
        <div className="grid">
          <Title text={title} as="h1" className="h1" split />
          <div className="side" data-reveal>
            <p className="lede">{lede}</p>
            {cta && <Btn href={cta[1]}>{cta[0]}</Btn>}
            {children}
          </div>
        </div>
      </section>
      {image && (
        <figure className="heroMedia" data-parallax style={{ margin: 0 }}>
          {chip && <span className="chipTag">{chip}</span>}
          <img src={sitePath(image)} alt={alt ?? ""} />
        </figure>
      )}
    </>
  );
}

export function Head({ eyebrow, title, body, cta, as = "h2" }: { eyebrow?: string; title: string; body?: string; cta?: Link; as?: "h1" | "h2" }) {
  return (
    <div className="head">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title text={title} as={as} className={as === "h1" ? "h1" : "h2"} split />
      {(body || cta) && (
        <div className="side" data-reveal>
          {body && <p className="lede">{body}</p>}
          {cta && <Btn href={cta[1]}>{cta[0]}</Btn>}
        </div>
      )}
    </div>
  );
}

export function WorkCard({ p, wide = false, title, category }: { p: Project; wide?: boolean; title?: string; category?: string }) {
  const c = projectCopy[p.slug];
  return (
    <a className={"card" + (wide ? " wide" : "")} href={sitePath("/case-studies/" + p.slug + "/")} data-reveal>
      <img loading="lazy" src={sitePath(p.image)} alt={p.client + " — " + p.scope} style={{ viewTransitionName: "case-" + p.slug }} />
      <span className="bl">
        <h3>{title ?? c?.title ?? p.scope}</h3>
        {!category && <span>{p.client}, {p.place}</span>}
      </span>
      <span className="br">{category ?? p.scope}</span>
    </a>
  );
}

export function ArticleCards({ slugs }: { slugs: string[] }) {
  return (
    <div className="posts">
      {slugs.map((slug) => {
        const a = articles.find((x) => x.slug === slug);
        const c = articleCopy[slug];
        if (!a || !c) return null;
        return (
          <a key={slug} href={sitePath("/insights/" + slug + "/")} data-reveal>
            <span className="postImg"><img src={sitePath("/stills/" + a.image + ".webp")} alt="" loading="lazy" /></span>
            <h3>{c.title}</h3>
            <span>{c.eyebrow}</span>
          </a>
        );
      })}
    </div>
  );
}

export function WorkGrid({ slugs, three = false }: { slugs: string[]; three?: boolean }) {
  const list = slugs.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <div className={"cards" + (three || list.length === 3 ? " three" : "")}>
      {list.map((p) => <WorkCard p={p} key={p.slug} />)}
    </div>
  );
}

export function ArticleRows({ slugs }: { slugs: string[] }) {
  return (
    <div className="rows">
      {slugs.map((slug) => {
        const a = articles.find((x) => x.slug === slug);
        const c = articleCopy[slug];
        if (!a || !c) return null;
        return (
          <a key={slug} href={sitePath("/insights/" + slug + "/")} data-reveal>
            <strong>{c.title}</strong>
            <span className="arrow" aria-hidden="true">↗</span>
            <p>{c.name} · {c.eyebrow}</p>
          </a>
        );
      })}
    </div>
  );
}

export function LinkRows({ links }: { links: Link[] }) {
  return (
    <div className="rows">
      {links.map(([label, href]) => (
        <a key={href + label} href={external(href) ? href : sitePath(href)} data-reveal>
          <strong>{label}</strong>
          <span className="arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Closing({ title, body, cta, tone = "orange", eyebrow = "Let’s talk", email = false }: { title: string; body?: string; cta: Link; tone?: "orange" | "dark"; eyebrow?: string; email?: boolean }) {
  return (
    <section className={"panel section closing " + tone}>
      <span className="eyebrow">{eyebrow}</span>
      <Title text={title} className="big" split />
      <div className="foot">
        {body ? (
          <div className="closingText">
            <p className="lede">{body}</p>
            {email && <a className="closingMail" href="mailto:hello@getmorph.com">hello@getmorph.com</a>}
          </div>
        ) : <span className="mono">hello@getmorph.com — +91 7568 7568 00</span>}
        <Btn href={cta[1]} tone={tone === "orange" ? "" : "light"}>{cta[0]}</Btn>
      </div>
    </section>
  );
}
