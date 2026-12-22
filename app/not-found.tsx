import { PageHero } from "../components/Blocks";
export default function Missing() {
  return <PageHero eyebrow="404" title="Page not found" lede="This page has moved or never existed." cta={["Back to Morph", "/"]} />;
}
