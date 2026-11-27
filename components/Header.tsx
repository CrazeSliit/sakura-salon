"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/data";
import { ArrowRight, Blossom, Close, Menu } from "./Icons";
import Roll from "./Roll";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      // hide on scroll down, return on scroll up (only applied on small screens via CSS)
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
      <span className="header__progress" ref={bar} aria-hidden="true" />
      <div className="container header__inner">
        <a href="#home" className="logo" aria-label="Sakura Salon, back to top">
          <Blossom />
          <span>sakura salon</span>
        </a>

        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              <Roll>{item.label}</Roll>
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="btn btn--pink btn--sm" href="#contact">
            <Roll>Book a ritual</Roll>
            <ArrowRight size={16} />
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-nav ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <button type="button" className="menu-btn mobile-nav__close" aria-label="Close menu" onClick={() => setOpen(false)}>
          <Close />
        </button>
        <nav aria-label="Mobile">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="mobile-nav__link" style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--pink" href="#contact" onClick={() => setOpen(false)} style={{ marginTop: 24, alignSelf: "flex-start" }}>
          <Roll>Book a ritual</Roll>
          <ArrowRight />
        </a>
      </div>
    </header>
  );
}
