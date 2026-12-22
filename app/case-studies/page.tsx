import Archive from "../../components/Archive";
import { work } from "../../lib/copy";
import { PageHero, Closing } from "../../components/Blocks";
export const metadata = {
  title: "Selected work",
  description: work.lede,
  alternates: { canonical: "/case-studies/" },
};
export default function Work() {
  return (
    <>
      <PageHero eyebrow={work.eyebrow} title={work.title} lede={work.lede} name="24 projects" />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <Archive />
      </section>
      <Closing title={work.closing.title} cta={work.closing.cta} />
    </>
  );
}
