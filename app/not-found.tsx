import { sitePath } from "../lib/site";
export default function Missing() {
  return (
    <section className="section">
      <span className="kicker">404</span>
      <h1>Page not found.</h1>
      <a className="pill primary" href={sitePath("/")}>
        Back to Morph ↗
      </a>
    </section>
  );
}
