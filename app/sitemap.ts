import { servicePages } from "../lib/specialties";
import { absoluteUrl } from "../lib/seo";
import { projects, articles } from "../lib/content";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "",
    "services",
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
    ...servicePages.map((s) => s.slug),
    ...projects.map((p) => "case-studies/" + p.slug),
    ...articles.map((a) => "insights/" + a.slug),
  ].map((path) => ({
    url: absoluteUrl("/" + (path ? path + "/" : "")),
  }));
}
