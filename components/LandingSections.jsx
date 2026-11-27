import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import UrlInput from "./UrlInput";
import StackingCards from "./StackingCards";

export function FeatureSection() {
  return <section className="section feature-section" id="features"><div className="container feature-layout"><div><div className="eyebrow">What we look at</div><h2 className="section-heading serif">A better view of what matters.</h2><p className="lead">A concise, grounded look at the parts of your website that shape real experiences.</p><Link className="btn btn-secondary" href="/compare" style={{ marginTop: 20 }}>Compare two sites <ArrowUpRight size={15}/></Link></div>
    <div className="feature-list">
      <article className="feature-row"><span className="feature-num">01</span><div><h3>Performance</h3><p>See how quickly your page loads and which changes could make it feel faster.</p></div><div className="feature-visual"><span className="spark-bars" aria-hidden="true"><i/><i/><i/><i/><i/></span></div></article>
      <article className="feature-row"><span className="feature-num">02</span><div><h3>Accessibility</h3><p>Surface common barriers that can make your site harder for people to use.</p></div><div className="feature-visual"><span className="contrast-pair" aria-hidden="true"><i/><i/></span></div></article>
      <article className="feature-row"><span className="feature-num">03</span><div><h3>Technical SEO</h3><p>Review foundational page signals like titles, descriptions, and crawlability.</p></div><div className="feature-visual"><span className="seo-type" aria-hidden="true">H₁</span></div></article>
      <article className="feature-row"><span className="feature-num">04</span><div><h3>Mobile experience</h3><p>Run Lighthouse in a mobile environment and inspect its real measurements.</p></div><div className="feature-visual"><span className="phone-outline" aria-hidden="true"/></div></article>
    </div></div></section>;
}

export function HowItWorks() {
  return <section className="how-section" id="how-it-works"><div className="container"><div className="how-head"><div><div className="eyebrow">Simple by design</div><h2 className="section-heading serif">From URL to next step.</h2></div><p className="lead">A useful audit should make the next move feel clear.</p></div>
    <div className="steps"><article className="step"><span className="step-number">01 / Start here</span><h3>Enter your website</h3><p>Share a public page URL. Choose mobile or desktop for your Lighthouse run.</p></article><article className="step"><span className="step-number">02 / We measure</span><h3>Let Lighthouse look</h3><p>Google analyzes your page across four quality categories and real lab metrics.</p></article><article className="step"><span className="step-number">03 / Make progress</span><h3>Review what matters</h3><p>Explore the key findings, compare strategies, and save a report for later.</p></article></div>
  </div></section>;
}

export function FinalCTA() {
  return <section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow" style={{ color: "#c6d7cc" }}>A better web starts here</div><h2>Make your website work better.</h2><p>Start with a real Lighthouse report. Take one useful step toward a faster, more accessible experience.</p></div><div className="w-full max-w-[410px]"><UrlInput compact buttonLabel="Analyze a website"/></div></div></section>;
}
