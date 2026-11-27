"use client";

import { useEffect, useRef } from "react";
import UrlInput from "./UrlInput";

export default function Hero() {
  const root = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let context;
    let cancelled = false;
    import("gsap").then(({ gsap }) => {
      if (cancelled || !root.current) return;
      context = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline.from(".hero-eyebrow", { opacity: 0, y: 10, duration: .45 })
          .from(".hero-title-line", { opacity: 0, y: 32, duration: .72, stagger: .12 }, "-=.2")
          .from(".hero-copy .lead", { opacity: 0, y: 15, duration: .55 }, "-=.32")
          .from(".hero-form", { opacity: 0, y: 15, duration: .55 }, "-=.25")
          .from(".preview", { opacity: 0, y: 24, rotate: 0, duration: .8 }, "-=.28")
          .from(".float-note", { opacity: 0, x: 12, duration: .45 }, "-=.4");
        gsap.to(".hero-dot", { y: -9, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      }, root);
    });
    return () => { cancelled = true; context?.revert(); };
  }, []);

  return <section className="hero" ref={root}><div className="container hero-grid">
    <div className="hero-copy"><div className="eyebrow hero-eyebrow">A thoughtful website audit</div>
      <h1 className="serif"><span className="hero-title-line">Your website</span><span className="hero-title-line">deserves a</span><span className="hero-title-line">better grade.</span></h1>
      <p className="lead">Understand performance, accessibility, and technical quality. Get a clearer path to a better web experience.</p>
      <div id="analyze"><UrlInput/></div>
    </div>
    <div className="hero-visual" aria-label="Illustration of a SiteGrade website audit report">
      <div className="orbit" aria-hidden="true"></div><div className="float-note">A clearer picture, in one report</div>
      <div className="preview"><div className="preview-top"><span className="preview-domain">A sample report layout</span><span className="preview-chip">Illustration</span></div>
        <div className="preview-score-row"><div className="score-ring" style={{ "--progress": 72 }}><div><strong>—</strong><small>score</small></div></div>
          <div className="preview-lines"><div className="preview-line"><b>Performance</b><span>—</span><div className="mini-bar"><i style={{ width: "62%" }}/></div></div><div className="preview-line"><b>Accessibility</b><span>—</span><div className="mini-bar"><i style={{ width: "78%" }}/></div></div><div className="preview-line"><b>Best practices</b><span>—</span><div className="mini-bar"><i style={{ width: "53%" }}/></div></div></div>
        </div><div className="preview-foot"><span>Illustrative layout · no live values</span><span>↗</span></div>
      </div><div className="hero-dot" aria-hidden="true"></div>
    </div>
  </div></section>;
}
