import Link from "next/link";

export default function Footer() {
  return <footer className="site-footer" id="about"><div className="container">
    <div className="footer-top"><div><Link href="/" className="brand"><span className="brand-mark grid h-[26px] w-[26px] place-items-center bg-forest text-white" aria-hidden="true">S</span>sitegrade</Link><p className="footer-description">A clearer picture of your website. Practical signals for a faster, more inclusive web.</p></div>
      <div className="footer-col"><b>Explore</b><Link href="/#features">Features</Link><Link href="/#how-it-works">How it works</Link><Link href="/compare">Compare websites</Link><Link href="/history">Audit history</Link></div>
      <div className="footer-col"><b>Measurement</b><span>Reports powered by Google PageSpeed Insights and Lighthouse.</span><a href="https://pagespeed.web.dev/" target="_blank" rel="noreferrer">About PageSpeed Insights ↗</a></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} SiteGrade</span><span>Thoughtful tools for a better web.</span></div>
  </div></footer>;
}
