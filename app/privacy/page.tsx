export const metadata = {
  title: "Enquiry privacy notice",
  alternates: { canonical: "/privacy/" },
};
export default function Privacy() {
  return (
    <section className="prose">
      <h1>Enquiry privacy notice</h1>
      <p>
        When you send a brief through the hosted form, the form sends your
        contact details, service selection and message to Morph through its form
        provider. Morph uses these details to respond to your project enquiry.
      </p>
      <p>
        On the GitHub Pages version, the enquiry button opens a draft in your
        email app. You can review and send it there. The appearance control
        saves your choice on this device. Project film links open YouTube, where
        YouTube’s privacy settings apply.
      </p>
      <p>
        For questions about an enquiry you have submitted, contact{" "}
        <a href="mailto:hello@getmorph.com">hello@getmorph.com</a>.
      </p>
    </section>
  );
}
