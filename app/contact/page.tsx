import Enquiry from "../../components/Enquiry";
export const metadata = {
  title: "Start a project",
  alternates: { canonical: "/contact/" },
};
export default function Contact() {
  return (
    <section className="section contact">
      <div>
        <span className="kicker">Project enquiries</span>
        <h1>
          Let’s create
          <br />
          what’s next<span>.</span>
        </h1>
        <p>Whether you are planning a cinematic AI film, an experience centre or an intelligent interactive solution, tell us about your idea, your audience and your timeline.</p>
        <a className="lineLink" href="mailto:hello@getmorph.com">
          hello@getmorph.com ↗
        </a>
        <a className="lineLink" href="tel:+917568756800">
          +91 7568 7568 00 ↗
        </a>
        <p className="contactLinks">
          Bengaluru, India · Presence in the UAE
          <br />
          <a href="https://www.linkedin.com/company/getmorph/">
            LinkedIn
          </a> ·{" "}
          <a href="https://www.instagram.com/morph.digital.solutions/">
            Instagram
          </a>{" "}
          · <a href="https://www.youtube.com/@illuminum_media">YouTube</a>
        </p>
      </div>
      <Enquiry />
    </section>
  );
}
