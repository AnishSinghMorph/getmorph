import { sitePath } from "../lib/site";

// Logo files carried over from the previous getmorph.com client wall.
const clients = ["Tata Elxsi", "dnata Travel", "Accenture", "AstraZeneca", "Unimoni", "Dubai CommerCity", "Tata Global Beverages", "Bosch", "LinkedIn", "3M", "RMZ Corp", "Quill", "alfanar", "Ogilvy", "McCann Health", "Wizcraft", "SAP", "FEWA", "Wipro", "Herbalife Nutrition", "Publicis", "Global Village", "Lowe", "The Phoenix Mills", "Titan", "SLK", "EcoEnergy Insights", "Amazon", "Glance", "Rakuten", "Wavemaker", "Showtime", "Elm", "Business Sweden", "Saudi Aramco", "DXB Live", "Kempegowda International Airport", "Modon", "Tata", "Unilever", "Mint Studios", "Dono Events", "United Technologies", "Tesco", "Automation Anywhere", "Biocon", "Infosys", "JWT", "Adani"];

// Two identical runs make the loop seamless; the second is hidden from assistive tech.
export default function Clients() {
  return (
    <div className="marquee">
      <ul>
        {[0, 1].map((run) =>
          clients.map((name, i) => (
            <li key={run + name} aria-hidden={run === 1 || undefined}>
              <img src={sitePath("/clients/c" + (i + 1) + ".png")} alt={run ? "" : name} width="205" height="92" loading="lazy" />
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
