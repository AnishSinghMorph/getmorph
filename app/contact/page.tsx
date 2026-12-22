import Enquiry from "../../components/Enquiry";
import { contact as s, footer } from "../../lib/copy";
import { PageHero } from "../../components/Blocks";
export const metadata = {
  title: "Start a project",
  description: s.lede,
  alternates: { canonical: "/contact/" },
};
export default function Contact() {
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.lede} name="Contact" />
      <section className="contactGrid">
        <div className="panel dark">
          <div style={{ display: "grid", gap: 18 }}>
            <span className="eyebrow">Get in touch</span>
            <div className="contactLines">
              <a className="big" href="mailto:hello@getmorph.com">hello@getmorph.com</a>
              <a className="big" href="tel:+917568756800">+91 7568 7568 00</a>
            </div>
            <p className="lede">{s.where}</p>
          </div>
          <div className="contactLines mono">
            {[footer.socials[0], footer.socials[2], footer.socials[1]].map(([n, u]) => <a key={u} href={u}>{n} ↗</a>)}
          </div>
        </div>
        <div className="panel sand">
          <span className="eyebrow" style={{ marginBottom: 20 }}>Project enquiry</span>
          <Enquiry />
        </div>
      </section>
    </>
  );
}
