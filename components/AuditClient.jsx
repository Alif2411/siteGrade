"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Printer, RefreshCw } from "lucide-react";
import Link from "next/link";
import ScoreCard from "./ScoreCard";
import LoadingState from "./LoadingState";
import AuditItem from "./AuditItem";
import { getMetric, getSummary, scoreValue } from "../lib/utils";
import { saveSummary } from "../lib/storage";

const scoreCategories = [
  ["Performance", "performance"], ["Accessibility", "accessibility"], ["Best Practices", "best-practices"], ["SEO", "seo"]
];
const metricDefinitions = [["First Contentful Paint", "first-contentful-paint"], ["Largest Contentful Paint", "largest-contentful-paint"], ["Speed Index", "speed-index"], ["Total Blocking Time", "total-blocking-time"], ["Cumulative Layout Shift", "cumulative-layout-shift"]];

function metricStatus(id, score) {
  if (score === null || score === undefined) return "unknown";
  return score >= .9 ? "good" : score >= .5 ? "warn" : "poor";
}

function FindingGroup({ title, items, audits, status }) {
  return <section className="finding-group"><div className="finding-head"><span>{title}</span><span className="finding-count">{items.length} checks</span></div>
    {items.length ? items.map((id) => <AuditItem key={id} audit={audits[id]} status={status}/>) : <p className="finding-description" style={{ padding: "0 18px 16px" }}>No checks in this group were returned for this report.</p>}
  </section>;
}

export default function AuditClient({ initialUrl, initialStrategy }) {
  const [url, setUrl] = useState(initialUrl || "");
  const [strategy, setStrategy] = useState(initialStrategy || "mobile");
  const [report, setReport] = useState(null);
  const [analyzedAt, setAnalyzedAt] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(initialUrl));
  const request = useRef(null);
  const router = useRouter();

  const analyze = useCallback(async (target = url, mode = strategy) => {
    if (!target) return;
    request.current?.abort();
    const controller = new AbortController(); request.current = controller;
    setLoading(true); setError(""); setReport(null);
    try {
      const response = await fetch(`/api/pagespeed?url=${encodeURIComponent(target)}&strategy=${mode}`, { signal: controller.signal, cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "The audit could not be completed.");
      if (!data?.lighthouseResult?.audits || !data?.lighthouseResult?.categories) throw new Error("Google returned an incomplete Lighthouse report. Please retry.");
      setReport(data);
      setAnalyzedAt(new Date().toISOString());
      try { saveSummary({ ...getSummary(data), strategy: mode }); } catch { /* Private browsing may block local storage. */ }
    } catch (reason) {
      if (reason.name !== "AbortError") setError(reason.message || "Something went wrong. Please retry.");
    } finally { if (!controller.signal.aborted) setLoading(false); }
  }, [url, strategy]);

  useEffect(() => {
    if (initialUrl) analyze(initialUrl, initialStrategy || "mobile");
    return () => request.current?.abort();
    // Initial query values define this page load; strategy changes are handled by the selector.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialUrl, initialStrategy]);

  function changeStrategy(next) {
    if (next === strategy) return;
    setStrategy(next);
    router.replace(`/audit?url=${encodeURIComponent(url)}&strategy=${next}`, { scroll: false });
  }

  const lr = report?.lighthouseResult;
  const audits = lr?.audits || {};
  const categories = lr?.categories || {};
  const meaningful = (id) => {
    const audit = audits[id];
    return audit && !["notApplicable", "manual", "informative", "passed", "notApplicable"].includes(audit.scoreDisplayMode);
  };
  const refs = [...new Set(Object.values(categories).flatMap((category) => (category?.auditRefs || []).map((ref) => ref.id)))];
  const failing = refs.filter((id) => meaningful(id) && audits[id].score !== null && audits[id].score < .9 && audits[id].scoreDisplayMode !== "notApplicable");
  const opportunities = failing.filter((id) => Number(audits[id]?.details?.overallSavingsMs || 0) > 0 || audits[id]?.details?.type === "opportunity").slice(0, 6);
  const diagnostics = failing.filter((id) => !opportunities.includes(id)).slice(0, 8);
  const passed = refs.filter((id) => meaningful(id) && audits[id].score !== null && audits[id].score >= .9).slice(0, 8);

  return <div className="container page-shell"><div className="eyebrow">SiteGrade report</div><h1 className="page-title">A clearer picture.</h1><p className="page-intro">A Google Lighthouse lab report with performance, accessibility, best practices, and basic technical SEO checks. Scores are Lighthouse classifications, not guarantees of rankings or overall quality.</p>
    {report && lr ? <>
      <div className="report-toolbar"><div><div className="report-domain">{lr.finalDisplayedUrl || lr.requestedUrl || url}</div><div className="report-date">Analyzed {analyzedAt ? new Date(analyzedAt).toLocaleString() : "—"} · {strategy === "mobile" ? "Mobile" : "Desktop"} Lighthouse run</div></div>
        <div className="toolbar-actions"><div className="segmented" role="group" aria-label="Analysis device"><button type="button" aria-pressed={strategy === "mobile"} onClick={() => changeStrategy("mobile")}>Mobile</button><button type="button" aria-pressed={strategy === "desktop"} onClick={() => changeStrategy("desktop")}>Desktop</button></div><button type="button" className="btn btn-secondary" onClick={() => analyze(url, strategy)}><RefreshCw size={14}/> Re-analyze</button><button type="button" className="btn" onClick={() => window.print()}><Printer size={14}/> Export report</button></div>
      </div>
      <div className="scores-grid">{scoreCategories.map(([title, key]) => <ScoreCard key={key} title={title} score={scoreValue(categories[key])}/>)}</div>
      <section className="report-section"><h2>Performance metrics</h2><p className="section-caption">Lab measurements from this Lighthouse run. Mobile tests do not guarantee a fully responsive experience.</p><div className="metrics-grid">{metricDefinitions.map(([name, id]) => { const metric = getMetric(report, id); const state = metricStatus(id, metric?.score); return <article className="metric" key={id}><div className="metric-name">{name}</div><div className="metric-value">{metric?.displayValue || "—"}</div><div className={`metric-state ${state}`}>{state === "good" ? "Within target" : state === "warn" ? "Could improve" : state === "poor" ? "Needs attention" : "Not reported"}</div></article>; })}</div></section>
      <section className="report-section"><h2>Audit findings</h2><p className="section-caption">A focused selection of Lighthouse checks, with measured detail and a plain language explanation.</p><div className="findings-grid"><FindingGroup title="Opportunities" items={opportunities} audits={audits} status="warn"/><FindingGroup title="Diagnostics" items={diagnostics} audits={audits} status="poor"/><FindingGroup title="Passed audits" items={passed} audits={audits} status="good"/></div></section>
      <section className="report-section"><h2>Technical SEO snapshot</h2><p className="section-caption">A few foundational checks Lighthouse provides; this is not a comprehensive SEO analysis or a ranking prediction.</p><div className="findings-grid"><FindingGroup title="SEO checks to review" items={(categories.seo?.auditRefs || []).map((ref) => ref.id).filter((id) => meaningful(id) && audits[id]?.score !== null && audits[id]?.score < .9).slice(0, 6)} audits={audits} status="warn"/><FindingGroup title="SEO checks passed" items={(categories.seo?.auditRefs || []).map((ref) => ref.id).filter((id) => meaningful(id) && audits[id]?.score >= .9).slice(0, 6)} audits={audits} status="good"/></div></section>
      <p className="warning-note">Report measurements can vary between runs. PageSpeed Insights provided this data for the selected URL and device strategy.</p>
    </> : loading ? <LoadingState url={url}/> : error ? <div className="error-panel" role="alert"><div className="eyebrow">Audit unavailable</div><h2>We couldn't complete this report.</h2><p className="page-intro" style={{ margin: "0 auto 20px" }}>{error}</p><div className="toolbar-actions" style={{ justifyContent: "center" }}><button type="button" className="btn" onClick={() => analyze(url, strategy)}><RefreshCw size={14}/> Try again</button><Link href="/" className="btn btn-secondary"><ArrowLeft size={14}/> Choose another URL</Link></div></div> : <div className="empty-state"><div className="eyebrow">Start an audit</div><h2>Add a URL to see its report.</h2><p className="page-intro" style={{ margin: "0 auto 18px" }}>Use the analyzer on the home page to begin a new Lighthouse run.</p><Link href="/#analyze" className="btn">Analyze a website</Link></div>}
  </div>;
}
