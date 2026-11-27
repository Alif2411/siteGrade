"use client";

import { useEffect, useState } from "react";
const messages = ["Connecting to Google Lighthouse…", "Measuring performance…", "Checking accessibility…", "Reviewing technical SEO…", "Preparing your report…"];

export default function LoadingState({ url }) {
  const [index, setIndex] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setIndex((current) => (current + 1) % messages.length), 2600); return () => window.clearInterval(timer); }, []);
  return <section className="loading-panel" aria-live="polite" aria-busy="true"><div className="loader-mark" aria-hidden="true"><span>S</span></div><div className="eyebrow">Your report is being prepared</div><h2>Taking a closer look.</h2><p className="muted" style={{ fontSize: 12, overflowWrap: "anywhere" }}>{url}</p><p className="loading-stage">{messages[index]}</p><div className="loading-track" aria-hidden="true"><i/></div><p className="muted" style={{ fontSize: 10 }}>Google's analysis can take a little while. These messages describe the experience, not API progress.</p></section>;
}
