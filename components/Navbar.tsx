"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { assets } from "@/lib/assets";
import { bookingHref, copy, locales, navigation } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();

    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }

    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }

    const desktop = matchMedia("(min-width: 66rem)");
    function onResize(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  function followAnchor(href: string) {
    setOpen(false);
    if (!open || !href.startsWith("#")) return;
    document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }

  return (
    <header
      className="site-header"
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a href="#inicio" className="brand-link" aria-label={copy.home[language]} onClick={() => followAnchor("#inicio")}>
        <Image src={assets.lockup} alt="" width={404} height={80} loading="eager" />
      </a>

      <nav className="desktop-nav" aria-label={copy.navigation[language]}>
        {navigation.map(({ href, label }) => <a key={href} href={href}>{label[language]}</a>)}
      </nav>

      <div className="nav-actions">
        <div className="language-switch" role="group" aria-label={copy.language[language]}>
          {(["pt", "en"] as const).map((option) => (
            <button
              type="button"
              key={option}
              lang={locales[option]}
              aria-pressed={language === option}
              aria-label={option === "pt" ? "Português" : "English"}
              onClick={() => setLanguage(option)}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>
        <a className="nav-book" href={bookingHref} onClick={() => followAnchor(bookingHref)}>
          {copy.book[language]}
        </a>
        <button
          ref={toggle}
          className="icon-button mobile-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={(open ? copy.closeNavigation : copy.openNavigation)[language]}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>

      <nav id="mobile-navigation" className="mobile-nav" hidden={!open} aria-label={copy.navigation[language]}>
        {navigation.map(({ href, label }, index) => (
          <a key={href} href={href} ref={index === 0 ? firstLink : undefined} onClick={() => followAnchor(href)}>
            {label[language]}
          </a>
        ))}
      </nav>
    </header>
  );
}
