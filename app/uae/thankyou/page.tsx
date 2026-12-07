import { sitePath } from "../../../lib/site";
export const metadata = { title: "Thank you", robots: { index: false } };
export default function Thanks() {
  return (
    <section className="section">
      <span className="kicker">Dubai studio</span>
      <h1>Thank you.</h1>
      <p>Your enquiry has reached the team.</p>
      <a className="lineLink" href={sitePath("/uae/")}>
        Back to Morph UAE ↗
      </a>
    </section>
  );
}
