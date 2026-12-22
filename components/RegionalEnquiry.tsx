"use client";
import { sitePath, emailEnquiries, openEnquiryDraft } from "../lib/site";

import { useState, FormEvent } from "react";
export default function RegionalEnquiry() {
  const [status, setStatus] = useState("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new URLSearchParams();
    new FormData(e.currentTarget).forEach((v, k) => data.append(k, String(v)));
    if (emailEnquiries) {
      openEnquiryDraft(data, "Morph Dubai project enquiry");
      setStatus("draft");
      return;
    }
    setStatus("sending");
    try {
      const token = process.env.NEXT_PUBLIC_UAE_FORM_TOKEN;
      if (token) data.set("gm_token", token);
      const r = await fetch(
        token ? "https://getmorph-send-email.herokuapp.com/uae.php" : "/",
        { method: "POST", body: data },
      );
      if (!r.ok) throw Error();
      location.assign(sitePath("/uae/thankyou/"));
    } catch {
      setStatus("error");
    }
  }
  return (
    <form
      className="enquiry"
      name="uae-enquiry"
      method="post"
      action={sitePath("/uae/thankyou/")}
      onSubmit={submit}
      data-netlify="true"
    >
      <input type="hidden" name="form-name" value="uae-enquiry" />
      <label>
        Name
        <input name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone (optional)
        <input name="telno" type="tel" autoComplete="tel" />
      </label>
      <label>
        Project brief
        <textarea name="message" rows={4} />
      </label>
      <button className="btn orange" disabled={status === "sending"}>
        {status === "sending"
          ? "Sending…"
          : "Send your brief"}
        <span className="arr" aria-hidden="true"><i>↗</i><i>↗</i></span>
      </button>
      <p role="status">
        {status === "draft"
          ? "Your email draft is ready. Review it in your email app and send when you’re ready."
          : status === "error"
            ? "We couldn’t send your enquiry. Please try again or email hello@getmorph.com."
            : ""}
      </p>
    </form>
  );
}
