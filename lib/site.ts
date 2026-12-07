// Plain anchors keep browser-native document transitions and history restoration.
export function sitePath(url: string) {
  return url.startsWith("/") && !url.startsWith("//")
    ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + url
    : url;
}
export const emailEnquiries = process.env.NEXT_PUBLIC_ENQUIRY_MODE === "email";
export function openEnquiryDraft(fields: URLSearchParams, subject: string) {
  const labels: Record<string, string> = {
    name: "Name",
    company: "Company",
    email: "Email",
    phone: "Phone",
    telno: "Phone",
    service: "Service",
    project: "Project",
    message: "Brief",
    timeline: "Timeline",
  };
  const body = Array.from(fields)
    .filter(([key, value]) => labels[key] && value.trim())
    .map(([key, value]) => labels[key] + ": " + value)
    .join("\n");
  window.location.href =
    "mailto:hello@getmorph.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
}
