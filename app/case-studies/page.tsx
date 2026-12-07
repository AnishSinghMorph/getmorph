import Archive from "../../components/Archive";
export const metadata = {
  title: "Selected work",
  alternates: { canonical: "/case-studies/" },
};
export default function Work() {
  return (
    <section className="section">
      <span className="kicker">Ideas made real</span>
      <h1>
        Selected work<span>.</span>
      </h1>
      <Archive />
    </section>
  );
}
