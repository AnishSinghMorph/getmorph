import { sitePath } from "../lib/site";
import type { Metadata } from "next";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "lenis/dist/lenis.css";
import "./style.css";
import Motion from "../components/Motion";
import { Header, Footer } from "../components/Shell";
export const metadata: Metadata = {
  metadataBase: new URL("https://getmorph.com"),
  title: {
    default: "Morph — Creative technology studio",
    template: "%s | Morph",
  },
  description:
    "Films, experience centres and interactive installations from Morph Digital Solutions in Bengaluru.",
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
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
