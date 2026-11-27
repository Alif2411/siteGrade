"use client";

import { useEffect, useRef } from "react";

export default function StackingCards() {
  const root = useRef(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 640px)").matches;
    if (reduce || mobile) return;
    let context;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        const cards = gsap.utils.toArray(".stack-card");
        cards.forEach((card, index) => {
          if (index === cards.length - 1) return;
          gsap.to(card, {
            scale: 1 - (cards.length - index - 1) * 0.035,
            opacity: 0.65,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: { trigger: card, start: "top top+=118", end: "bottom top+=100", scrub: true, invalidateOnRefresh: true }
          });
        });
        gsap.from(".stack-head", { opacity: 0, y: 20, duration: .7, ease: "power2.out", scrollTrigger: { trigger: ".stack-head", start: "top 88%", once: true } });
      }, root);
    });
    return () => { cancelled = true; context?.revert(); };
  }, []);

  return <section className="stack-section" ref={root}><div className="container"><div className="stack-head"><div className="eyebrow">A report with direction</div><h2 className="serif">Numbers are a start.<br/>Knowing what to do is better.</h2><p className="lead">SiteGrade keeps the signal close to the explanation, so the next improvement feels within reach.</p></div>
    <div className="stack-cards"><article className="stack-card"><div><span className="stack-index">01 — Find the friction</span><h3>See what slows you down.</h3><p>Review Lighthouse's measured opportunities and the evidence behind each one.</p></div><div className="stack-graphic"><span className="stack-score">↗</span></div></article>
      <article className="stack-card"><div><span className="stack-index">02 — Make it clearer</span><h3>Build for more people.</h3><p>Accessibility checks can reveal common issues that deserve a closer look.</p></div><div className="stack-graphic"><span className="stack-score" style={{ fontSize: 47 }}>A<span style={{ color: "#a8b8ab" }}>a</span></span></div></article>
      <article className="stack-card"><div><span className="stack-index">03 — Track the change</span><h3>Compare your progress.</h3><p>Keep browser-local report summaries and see two websites side by side.</p></div><div className="stack-graphic"><span className="stack-score" style={{ fontSize: 62 }}>↗</span></div></article></div>
  </div></section>;
}
