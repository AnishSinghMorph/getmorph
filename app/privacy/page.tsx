import { PageHero } from "../../components/Blocks";
export const metadata = {
  title: "Enquiry privacy notice",
  alternates: { canonical: "/privacy/" },
};
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Your enquiry" title="Enquiry privacy notice" lede="When you submit the hosted enquiry form, the contact information, service selection and message you provide are sent to Morph through its form provider. Morph uses this information to respond to your project enquiry." />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="prose">
          <section>
            <p>On the GitHub Pages version, the enquiry action opens a draft in your email application, where you can review and send it yourself.</p>
            <p>Your appearance preference is saved on your device. Project film links take you to YouTube, where YouTube’s privacy settings apply.</p>
            <p>Questions about an enquiry? Contact <a href="mailto:hello@getmorph.com">hello@getmorph.com</a>.</p>
          </section>
        </div>
      </section>
    </>
  );
}
