import { formatMetric, metricState, readFinding } from "../lib/utils";

export default function AuditItem({ audit, status }) {
  const state = status || metricState(audit);
  const displayValue = audit?.displayValue;
  const potential = audit?.details?.overallSavingsMs;
  return <article className="finding"><div className="finding-title">{audit?.title || "Lighthouse check"}</div><p className="finding-description">{readFinding(audit)}</p>
    <div className="finding-meta"><span className={`badge ${state === "good" ? "good" : state === "poor" ? "bad" : state === "warn" ? "warn" : ""}`}>{state === "good" ? "Passed" : state === "poor" ? "Needs attention" : state === "warn" ? "Review" : "Informational"}</span>{displayValue && <span className="badge">{displayValue}</span>}{Number.isFinite(potential) && potential > 0 && <span className="badge">Potential saving: {formatMetric(potential, "millisecond")}</span>}</div>
  </article>;
}
