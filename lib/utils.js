export function normalizeWebsiteUrl(value) {
  const input = value.trim();
  if (!input) return { error: "Enter a website URL to continue." };
  const withProtocol = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(input) ? input : `https://${input}`;
  try {
    const url = new URL(withProtocol);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".") || url.hostname.includes(" ")) throw new Error();
    return { url: url.toString() };
  } catch { return { error: "Enter a valid website address, like example.com." }; }
}

export function scoreValue(category) {
  const score = category?.score;
  return Number.isFinite(score) ? Math.round(score * 100) : null;
}

export function scoreLabel(score) {
  if (score === null || score === undefined) return "Unavailable";
  if (score >= 90) return "Good";
  if (score >= 50) return "Needs improvement";
  return "Poor";
}

export function formatMetric(value, unit) {
  if (value === null || value === undefined || value === "") return "—";
  if (unit === "millisecond") {
    const amount = Number(value);
    return amount >= 1000 ? `${(amount / 1000).toFixed(1)} s` : `${Math.round(amount)} ms`;
  }
  if (unit === "unitless") return Number(value).toFixed(3);
  return `${value}${unit === "byte" ? " B" : ""}`;
}

export function getSummary(report) {
  const lr = report?.lighthouseResult;
  const categories = lr?.categories || {};
  return {
    url: lr?.finalDisplayedUrl || lr?.requestedUrl || "",
    date: new Date().toISOString(),
    strategy: lr?.configSettings?.emulatedFormFactor === "desktop" ? "desktop" : (lr?.configSettings?.formFactor === "desktop" ? "desktop" : "mobile"),
    scores: {
      performance: scoreValue(categories.performance),
      accessibility: scoreValue(categories.accessibility),
      bestPractices: scoreValue(categories["best-practices"]),
      seo: scoreValue(categories.seo)
    }
  };
}

export function getMetric(report, id) { return report?.lighthouseResult?.audits?.[id]; }

export function metricState(audit) {
  const score = audit?.score;
  if (score === null || score === undefined) return "unknown";
  if (score >= 0.9) return "good";
  if (score >= 0.5) return "warn";
  return "poor";
}

export function readFinding(audit) {
  if (!audit) return "Google Lighthouse did not provide a description for this check.";
  const text = audit.description || audit.explanation || audit.title || "Lighthouse provided no further detail.";
  return text.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1").replace(/\s*\[Learn more\]\([^)]*\)/g, "").trim();
}
