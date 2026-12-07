import { sitePath } from "../lib/site";

// Logo files carried over from the previous getmorph.com client wall.
const clients = ["Tata Elxsi", "dnata Travel", "Accenture", "AstraZeneca", "Unimoni", "Dubai CommerCity", "Tata Global Beverages", "Bosch", "LinkedIn", "3M", "RMZ Corp", "Quill", "alfanar", "Ogilvy", "McCann Health", "Wizcraft", "SAP", "FEWA", "Wipro", "Herbalife Nutrition", "Publicis", "Global Village", "Lowe", "The Phoenix Mills", "Titan", "SLK", "EcoEnergy Insights", "Amazon", "Glance", "Rakuten", "Wavemaker", "Showtime", "Elm", "Business Sweden", "Saudi Aramco", "DXB Live", "Kempegowda International Airport", "Modon", "Tata", "Unilever", "Mint Studios", "Dono Events", "United Technologies", "Tesco", "Automation Anywhere", "Biocon", "Infosys", "JWT", "Adani"];

export default function Clients() {
  return (
    <section className="section" aria-labelledby="clients">
      <span className="kicker">Credibility</span>
      <h2 id="clients">
        Brands we’ve worked with<span>.</span>
      </h2>
      <ul className="clients">
        {clients.map((name, i) => (
          <li key={name}>
            <img src={sitePath("/clients/c" + (i + 1) + ".png")} alt={name} width="205" height="92" loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
}
