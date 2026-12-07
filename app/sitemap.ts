import { services, projects, articles } from "../lib/content";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "",
    "about",
    "contact",
    "privacy",
    "emerging-technologies",
    "insights",
    "case-studies",
    "media",
    "concept",
    "warranty",
    "aero-show-experience",
    "uae",
    ...services.map((s) => s.slug),
    ...projects.map((p) => "case-studies/" + p.slug),
    ...articles.map((a) => "insights/" + a.slug),
  ].map((path) => ({
    url: "https://getmorph.com/" + (path ? path + "/" : ""),
  }));
}
