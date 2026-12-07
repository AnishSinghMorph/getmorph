const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || (base === "/getmorph" ? "https://anishsinghmorph.github.io" : "https://getmorph.com");
export const absoluteUrl = (path: string) => new URL(base + path, origin).href;
