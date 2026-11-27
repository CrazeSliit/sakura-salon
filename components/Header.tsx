"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/data";
import { Blossom, Close, Menu } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#home" className="logo" aria-label="Sakura Salon, back to top">
          <Blossom />
          <span>sakura salon</span>
        </a>

        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="btn btn--pink btn--sm" href="#contact">
            Book a ritual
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
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} style={{ display: "block" }}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--pink" href="#contact" onClick={() => setOpen(false)} style={{ marginTop: 24, alignSelf: "flex-start" }}>
          Book a ritual
        </a>
      </div>
    </header>
  );
}
