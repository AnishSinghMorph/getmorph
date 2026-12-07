import { sitePath } from "../lib/site";
export default function CollectionHero({
  label,
  title,
  description,
  image,
  alt,
  children,
}: {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="splitHero collectionHero">
      <div>
        <span className="kicker">{label}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
      <img src={sitePath(image)} alt={alt} />
    </section>
  );
}
