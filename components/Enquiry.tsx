"use client";
import { sitePath, emailEnquiries, openEnquiryDraft } from "../lib/site";

import { useEffect, useState, FormEvent } from "react";
const interests: [string, string[]][] = [
  ["AI film", ["ai-film-production"]],
  ["Experience centre", ["experience-centers"]],
  ["Intelligent application", ["interactive-applications"]],
  ["Immersive brand experience", ["experience-centers", "interactive-applications"]],
];
export default function Enquiry() {
  const [service, setService] = useState("");
  const [project, setProject] = useState("");
  const [state, setState] = useState("idle");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const s = q.get("service");
    const match = interests.find(([, slugs]) => slugs.includes(s || ""));
    if (match) setService(match[0]);
    setProject(q.get("project") || "");
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    setState("sending");
    try {
      const data = new URLSearchParams();
      new FormData(form).forEach((v, k) => data.append(k, String(v)));
      if (emailEnquiries) {
        openEnquiryDraft(data, "Morph project enquiry");
        setState("draft");
        return;
      }
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
      });
      if (!response.ok) throw Error();
      form.reset();
      setProject("");
      setService("");
      setState("sent");
    } catch {
      setState("error");
    }
  }
  return (
    <form
      className="enquiry"
      name="contact"
      method="POST"
      action={sitePath("/")}
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={submit}
    >
      <input
        type="hidden"
        name="subject"
        value="New enquiry from getmorph.com"
      />
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="project" value={project} />
      <label hidden>
        Leave empty
        <input name="bot-field" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="formGrid">
        <label>
          Name
          <input required name="name" autoComplete="name" />
        </label>
        <label>
          Company
          <input required name="company" autoComplete="organization" />
        </label>
        <label>
          Work email
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Phone (optional)
          <input type="tel" name="phone" autoComplete="tel" />
        </label>
        <label>
          I’m interested in
          <select
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="">Still exploring</option>
            {interests.map(([label]) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Timeline
          <select name="timeline">
            <option>Still exploring</option>
            <option>Within 3 months</option>
            <option>3–6 months</option>
            <option>Beyond 6 months</option>
          </select>
        </label>
      </div>
      <label>
        Project brief
        <textarea
          required
          name="message"
          rows={4}
          placeholder="What would you like to create?"
        />
      </label>
      {project && <p>Project reference · {project}</p>}
      <label className="consent">
        <input required name="consent" type="checkbox" />{" "}
        <span>
          Morph may contact me about this enquiry.{" "}
          <a href={sitePath("/privacy/")}>Privacy notice</a>
        </span>
      </label>
      <button className="pill primary" disabled={state === "sending"}>
        {state === "sending"
          ? "Sending…"
          : emailEnquiries
            ? "Open email draft ↗"
            : "Send enquiry ↗"}
      </button>
      <p role="status">
        {state === "draft"
          ? "Send your draft in your email app to complete the enquiry."
          : state === "sent"
            ? "Thank you. Your enquiry has been sent."
            : state === "error"
              ? "Your enquiry could not be sent. Try again or email hello@getmorph.com."
              : ""}
      </p>
    </form>
  );
}
