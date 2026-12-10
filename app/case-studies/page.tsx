import Archive from "../../components/Archive";
export const metadata = {
  title: "Selected work",
  alternates: { canonical: "/case-studies/" },
};
export default function Work() {
  return (
    <section className="section">
      <span className="kicker">Case studies</span>
      <h1>
        Proven work, explained<span>.</span>
      </h1>
      <Archive />
    </section>
  );
}
