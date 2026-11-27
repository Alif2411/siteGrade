"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Trash2 } from "lucide-react";
import { clearHistory, readHistory, removeHistoryItem } from "../lib/storage";

export default function HistoryClient() {
  const [items, setItems] = useState([]);
  useEffect(() => setItems(readHistory()), []);
  function remove(id) { removeHistoryItem(id); setItems(readHistory()); }
  function clear() { clearHistory(); setItems([]); }

  return <div className="container page-shell"><div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 20, flexWrap: "wrap" }}><div><div className="eyebrow">Your saved reports</div><h1 className="page-title">Audit history.</h1><p className="page-intro">A small record of completed audits, saved in this browser for quick access.</p></div>{items.length > 0 && <button className="btn btn-secondary" type="button" onClick={clear}><Trash2 size={14}/> Clear all history</button>}</div>
    {!items.length ? <div className="empty-state" style={{ marginTop: 36 }}><div className="eyebrow">Nothing saved yet</div><h2>Your next audit will appear here.</h2><p className="page-intro" style={{ margin: "0 auto 20px" }}>Run an audit to save its URL, date, scores, and device strategy.</p><Link href="/#analyze" className="btn">Analyze a website <ArrowUpRight size={14}/></Link></div> : <div className="history-list">{items.map((item) => <article className="history-row" key={item.id}><div className="history-site"><div className="history-url">{item.url}</div><div className="history-date">{new Date(item.date).toLocaleString()} · {item.strategy === "desktop" ? "Desktop" : "Mobile"}</div></div>{[["P", "performance"], ["A", "accessibility"], ["BP", "bestPractices"], ["SEO", "seo"]].map(([label, key]) => <div className="history-score" key={key}><b>{item.scores?.[key] ?? "—"}</b><span>{label}</span></div>)}<Link href={`/audit?url=${encodeURIComponent(item.url)}&strategy=${item.strategy}`} className="btn btn-secondary" aria-label={`View report for ${item.url}`}>View report</Link><button type="button" className="icon-button" onClick={() => remove(item.id)} aria-label={`Remove ${item.url} from history`}><Trash2 size={15}/></button></article>)}</div>}
    <p className="warning-note">History is stored only in this browser's local storage. It is not synchronized across devices and may be cleared by your browser.</p>
  </div>;
}
