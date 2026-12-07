import { absoluteUrl } from "../lib/seo";

export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export function Breadcrumbs({ items }: { items: [string, string][] }) {
  return <StructuredData data={{
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...items].map(([name, url], index) => ({
      "@type": "ListItem", position: index + 1, name, item: absoluteUrl(url),
    })),
  }} />;
}
