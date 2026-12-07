// Emit aliases for old inbound links on both static file servers and Netlify.
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const routes = [
  "about",
  "contact",
  "experience-centers",
  "concept",
  "media",
  "warranty",
  "aero-show-experience",
  "links",
];
const aliases = new Map([
  ["index-1.html", "/"],
  ["error-404.html", "/404/"],
  ["uae/thankyou.html", "/uae/thankyou/"],
]);
for (const route of routes) {
  aliases.set(route + ".html", "/" + route + "/");
  aliases.set(route + "-1.html", "/" + route + "/");
}
const redirects = [
  await readFile("_redirects", "utf8"),
  "/index.html / 301!",
  "/uae/index.html /uae/ 301!",
];
for (const [source, dest] of aliases) {
  const target = base + dest;
  await mkdir("public/" + source.split("/").slice(0, -1).join("/"), {
    recursive: true,
  });
  await writeFile(
    "public/" + source,
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>Morph</title><meta http-equiv="refresh" content="0; url=' +
      target +
      '"><a href="' +
      target +
      '">Continue to Morph</a></html>',
  );
  redirects.push("/" + source + " " + target + " 301!");
}
await writeFile("public/_redirects", redirects.join("\n") + "\n");
await copyFile("_headers", "public/_headers");
const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || (base === "/getmorph" ? "https://anishsinghmorph.github.io" : "https://getmorph.com");
const robots = (await readFile("robots.txt", "utf8")).replace(/^Sitemap:.*$/m, "Sitemap: " + origin + base + "/sitemap.xml");
await writeFile("public/robots.txt", robots);
