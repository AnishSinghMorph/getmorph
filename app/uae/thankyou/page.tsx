import { PageHero } from "../../../components/Blocks";
export const metadata = { title: "Thank you", robots: { index: false } };
export default function Thanks() {
  return <PageHero eyebrow="Morph / Dubai" title="Thanks for sharing your idea" lede="Your enquiry has been received." cta={["Back to Morph UAE", "/uae/"]} />;
}
