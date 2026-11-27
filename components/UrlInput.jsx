"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { normalizeWebsiteUrl } from "../lib/utils";

export default function UrlInput({ buttonLabel = "Analyze website", compact = false }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  function submit(event) {
    event.preventDefault();
    const result = normalizeWebsiteUrl(value);
    if (result.error) { setError(result.error); return; }
    setError("");
    router.push(`/audit?url=${encodeURIComponent(result.url)}&strategy=mobile`);
  }
  return <form className={`hero-form${compact ? " compact-form" : ""}`} onSubmit={submit} noValidate>
    <label className="field-label" htmlFor={compact ? "cta-url" : "website-url"}>Website URL</label>
    <div className="url-row"><input className="input" id={compact ? "cta-url" : "website-url"} type="text" inputMode="url" autoComplete="url" placeholder="yourwebsite.com" value={value} aria-describedby={error ? "url-error" : "url-note"} aria-invalid={Boolean(error)} onChange={(event) => { setValue(event.target.value); if (error) setError(""); }} />
      <button className="btn" type="submit">{buttonLabel}<ArrowUpRight size={15} aria-hidden="true"/></button></div>
    {error ? <p className="hero-error" id="url-error" role="alert">{error}</p> : <p className="hero-note" id="url-note"><span aria-hidden="true">◉</span> Powered by Google PageSpeed Insights</p>}
  </form>;
}
