"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const close = () => setOpen(false);
  return <header className={`site-nav${scrolled ? " scrolled" : ""}`}>
    <div className="container nav-inner">
      <Link href="/" className="brand" aria-label="SiteGrade home" onClick={close}><span className="brand-mark grid h-[26px] w-[26px] place-items-center bg-forest text-white" aria-hidden="true">S</span>sitegrade</Link>
      <nav className={`nav-links${open ? " open" : ""}`} id="primary-navigation" aria-label="Main navigation">
        <a href="/#features" onClick={close}>Features</a><a href="/#how-it-works" onClick={close}>How it works</a><a href="/#about" onClick={close}>About</a><Link href="/history" onClick={close}>History</Link><Link href="/compare" onClick={close}>Compare</Link>
      </nav>
      <Link href="/#analyze" className="btn nav-cta">Analyze a website <span aria-hidden="true">↗</span></Link>
      <button className="nav-mobile" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
    </div>
  </header>;
}
