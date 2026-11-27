"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { normalizeWebsiteUrl, scoreValue } from "../lib/utils";

const categories = [["Performance", "performance", "score"], ["Accessibility", "accessibility", "score"], ["Best Practices", "best-practices", "score"], ["SEO", "seo", "score"], ["First Contentful Paint", "first-contentful-paint", "time"], ["Largest Contentful Paint", "largest-contentful-paint", "time"], ["Cumulative Layout Shift", "cumulative-layout-shift", "unitless"], ["Total Blocking Time", "total-blocking-time", "time"]];

function readValue(report, key, type) {
  const lr = report?.lighthouseResult;
  if (type === "score") return scoreValue(lr?.categories?.[key]);
  const audit = lr?.audits?.[key];
  if (!audit) return null;
  return { raw: audit.details?.numericValue ?? null, display: audit.displayValue || "—" };
}

function betterFor(a, b, type) {
  if (a === null || b === null || a === undefined || b === undefined) return "";
  const av = type === "score" ? a : a.raw;
  const bv = type === "score" ? b : b.raw;
  if (!Number.isFinite(av) || !Number.isFinite(bv) || av === bv) return "";
  return (type === "score" ? av > bv : av < bv) ? "a" : "b";
}

export default function CompareClient() {
  const [urlA, setUrlA] = useState(""); const [urlB, setUrlB] = useState("");
  const [strategy, setStrategy] = useState("mobile"); const [results, setResults] = useState([null, null]);
  const [errors, setErrors] = useState(["", ""]); const [loading, setLoading] = useState(false); const [formError, setFormError] = useState("");
  const controllers = useRef([]);
  async function run(event) {
    event.preventDefault();
    const inputs = [normalizeWebsiteUrl(urlA), normalizeWebsiteUrl(urlB)];
    if (inputs.some((item) => item.error)) { setFormError(inputs.map((item, i) => item.error ? `Website ${i ? "B" : "A"}: ${item.error}` : "").filter(Boolean).join(" ")); return; }
    setFormError(""); setResults([null, null]); setErrors(["", ""]); setLoading(true);
    controllers.current.forEach((controller) => controller?.abort());
    controllers.current = inputs.map(() => new AbortController());
    const outcomes = await Promise.all(inputs.map(async (input, index) => {
      try {
        const response = await fetch(`/api/pagespeed?url=${encodeURIComponent(input.url)}&strategy=${strategy}`, { signal: controllers.current[index].signal, cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data?.error || "This audit could not be completed.");
        if (!data?.lighthouseResult?.audits || !data?.lighthouseResult?.categories) throw new Error("Google returned incomplete Lighthouse data.");
        return { report: data, error: "" };
      } catch (error) { return { report: null, error: error.name === "AbortError" ? "Request canceled." : (error.message || "Audit failed.") }; }
    }));
    setResults(outcomes.map((item) => item.report)); setErrors(outcomes.map((item) => item.error)); setLoading(false);
  }
  const ready = results.some(Boolean);
  return <div className="container page-shell"><div className="eyebrow">Side by side</div><h1 className="page-title">Compare two websites.</h1><p className="page-intro">Run two separate Lighthouse audits using the same device strategy. Each result reflects one lab run and can vary over time.</p>
    <form className="form-panel compare-form" onSubmit={run} noValidate><div><label className="field-label" htmlFor="compare-a">Website A</label><input className="input" id="compare-a" type="text" inputMode="url" placeholder="firstsite.com" value={urlA} aria-label="Website A URL" onChange={(e) => setUrlA(e.target.value)}/></div><div><label className="field-label" htmlFor="compare-b">Website B</label><input className="input" id="compare-b" type="text" inputMode="url" placeholder="secondsite.com" value={urlB} aria-label="Website B URL" onChange={(e) => setUrlB(e.target.value)}/></div><button type="submit" className="btn" disabled={loading}>{loading ? "Comparing…" : "Compare websites"}{loading ? <RefreshCw size={14}/> : <ArrowUpRight size={14}/>}</button><div className="strategy-row"><span className="field-label" style={{ margin: 0 }}>Device strategy</span><div className="segmented" role="group" aria-label="Comparison device"><button type="button" aria-pressed={strategy === "mobile"} onClick={() => setStrategy("mobile")}>Mobile</button><button type="button" aria-pressed={strategy === "desktop"} onClick={() => setStrategy("desktop")}>Desktop</button></div><span className="muted" style={{ fontSize: 10 }}>Two independent API requests</span></div>{formError && <p className="error-text" role="alert" style={{ gridColumn: "1/-1" }}>{formError}</p>}</form>
    {loading && <div className="loading-panel" style={{ marginTop: 20 }} aria-live="polite"><div className="loader-mark"><span>S</span></div><h2>Running both audits.</h2><p className="loading-stage">Google PageSpeed Insights is analyzing each website.</p><div className="loading-track"><i/></div></div>}
    {!loading && (errors[0] || errors[1]) && <div className="findings-grid" style={{ marginTop: 18 }}>{errors.map((error, index) => error && <div className="error-panel" key={index} role="alert"><div className="eyebrow">Website {index ? "B" : "A"} unavailable</div><h2>That audit did not finish.</h2><p className="page-intro" style={{ margin: "0 auto" }}>{error}</p></div>)}</div>}
    {!loading && ready && <section className="report-section"><h2>Comparison results</h2><p className="section-caption">Green marks the better value where a direct comparison is available. Lower times are better; higher category scores are better.</p><div className="compare-table-wrap"><table className="compare-table"><thead><tr><th>Measure</th><th>Website A — {results[0]?.lighthouseResult?.finalDisplayedUrl || urlA}</th><th>Website B — {results[1]?.lighthouseResult?.finalDisplayedUrl || urlB}</th><th>Result</th></tr></thead><tbody>{categories.map(([label, key, type]) => { const a = readValue(results[0], key, type); const b = readValue(results[1], key, type); const winner = betterFor(a, b, type); const aText = a === null ? "—" : type === "score" ? a : a.display; const bText = b === null ? "—" : type === "score" ? b : b.display; return <tr key={key}><td>{label}</td><td className={winner === "a" ? "winner" : winner === "b" ? "loser" : ""}>{aText}</td><td className={winner === "b" ? "winner" : winner === "a" ? "loser" : ""}>{bText}</td><td className="winner">{winner ? `Website ${winner.toUpperCase()} leads` : (a === null || b === null ? "Unavailable" : "Even")}</td></tr>; })}</tbody></table></div></section>}
  </div>;
}
