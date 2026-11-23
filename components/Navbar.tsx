"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Menu, X } from "lucide-react";
import { assets } from "@/lib/assets";
import { bookingHref, copy, locales, navigation } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function readScrolled() {
  return window.scrollY > 24;
}

export function Navbar({ onReservationPage = false }: { onReservationPage?: boolean }) {
  const homeTarget = (hash: string) => onReservationPage ? `/${hash}` : hash;
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribeToScroll, readScrolled, () => false);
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
    <>
      <header
        className={`site-header liquid-glass glass-navigation${onReservationPage ? "" : " home-header"}`}
        data-visible={onReservationPage || scrolled || open}
        ref={root}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <a href={homeTarget("#inicio")} className="brand-link" aria-label={copy.home[language]} onClick={() => followAnchor(homeTarget("#inicio"))}>
          <Image src={assets.lockup} alt="" width={404} height={80} sizes="9.5rem" loading={onReservationPage ? "eager" : "lazy"} />
        </a>

        <nav className="desktop-nav" aria-label={copy.navigation[language]}>
          {navigation.map(({ href, label }) => <a key={href} href={homeTarget(href)}>{label[language]}</a>)}
        </nav>

        <div className="nav-actions">
          <div className="language-switch liquid-glass" role="group" aria-label={copy.language[language]}>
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
          {!onReservationPage && (
            <Link className="nav-book liquid-glass glass-accent" href={bookingHref} onClick={() => setOpen(false)}>
              {copy.book[language]}
            </Link>
          )}
          <button
            ref={toggle}
            className="icon-button mobile-toggle liquid-glass"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={(open ? copy.closeNavigation : copy.openNavigation)[language]}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>

        <nav id="mobile-navigation" className="mobile-nav liquid-glass glass-navigation" hidden={!open} aria-label={copy.navigation[language]}>
          {navigation.map(({ href, label }, index) => (
            <a key={href} href={homeTarget(href)} ref={index === 0 ? firstLink : undefined} onClick={() => followAnchor(homeTarget(href))}>
              {label[language]}
            </a>
          ))}
        </nav>
      </header>
      {!onReservationPage && (
        <Link className="button liquid-glass glass-accent mobile-booking" href={bookingHref} hidden={!scrolled}>
          <CalendarDays size={16} aria-hidden />
          {copy.book[language]}
        </Link>
      )}
    </>
  );
}
