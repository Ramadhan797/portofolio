"use client";

import { CodeXml, Mail, Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { portfolio } from "@/content/portfolio";

export function SiteHeader({ home = false }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 22));

  function handleEscape(event: KeyboardEvent) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className="header" onKeyDown={handleEscape}>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <div className={`site-shell header-shell${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-bar">
          <Link className="brand" href={home ? "#atas" : "/"} onClick={() => setOpen(false)}>
            <span className="brand-icon"><CodeXml size={19} strokeWidth={1.8} aria-hidden="true" /></span>
            <span>{portfolio.name}<span className="brand-period">.</span></span>
          </Link>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {portfolio.navigation.map((item) => (
              <Link key={item.id} href={`${home ? "" : "/"}#${item.id}`}>{item.label}</Link>
            ))}
          </nav>

          <Link href={home ? "#kontak" : "/#kontak"} className="button header-contact">
            <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
            Hubungi saya
          </Link>

          <button
            ref={toggle}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>

        <nav className="mobile-nav" id="mobile-nav" hidden={!open} aria-label="Navigasi utama">
          {portfolio.navigation.map((item) => (
            <Link key={item.id} href={`${home ? "" : "/"}#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href={home ? "#kontak" : "/#kontak"} onClick={() => setOpen(false)}>Kontak</Link>
        </nav>
      </div>
    </header>
  );
}
