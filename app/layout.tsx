import { sitePath } from "../lib/site";
import { absoluteUrl } from "../lib/seo";
import { StructuredData } from "../components/StructuredData";
import type { Metadata } from "next";
import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "lenis/dist/lenis.css";
import "./style.css";
import Motion from "../components/Motion";
import { Header, Footer } from "../components/Shell";
export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: "Morph — We make the unexpected real",
    template: "%s | Morph",
  },
  description:
    "Stories that move. Spaces that respond. Technology that thinks. Films, immersive experiences and intelligent applications from Morph Digital Solutions, Bengaluru.",
  icons: { icon: sitePath("/favicon.ico") },
};
const init =
  "try{document.documentElement.dataset.theme=localStorage.getItem('morph-theme')||'system'}catch(e){}";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <StructuredData data={{ "@context": "https://schema.org", "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "Morph Digital Solutions", alternateName: "Morph", url: absoluteUrl("/"), description: "Creative technology, AI filmmaking and experience engineering company in Bengaluru, India.", foundingDate: "2009", email: "hello@getmorph.com", telephone: "+91-7568-7568-00", areaServed: ["IN", "AE"], address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" }, knowsAbout: ["AI filmmaking", "Film production", "Experience centre design", "Exhibition pavilion design", "Immersive experiences", "Interactive applications", "LED displays and video walls", "Film digitisation and restoration"], sameAs: ["https://www.linkedin.com/company/getmorph/", "https://www.instagram.com/morph.digital.solutions/", "https://www.youtube.com/@illuminum_media"], contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+91-7568-7568-00", email: "hello@getmorph.com", areaServed: ["IN", "AE"], availableLanguage: ["en"] } }} />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
