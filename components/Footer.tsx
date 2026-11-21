"use client";

import Image from "next/image";
import { assets } from "@/lib/assets";
import { copy, navigation, restaurant } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { language } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="brand-link" href="#inicio" aria-label={copy.home[language]}>
          <Image src={assets.lockup} alt="" width={404} height={80} />
        </a>
        <nav aria-label={copy.footerNavigation[language]}>
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label[language]}</a>)}
          <a href="#opinioes">{copy.reviews[language]}</a>
        </nav>
        <address>
          <span>{restaurant.address}</span>
          <a href={restaurant.phoneHref}>{restaurant.phone}</a>
        </address>
      </div>
    </footer>
  );
}
