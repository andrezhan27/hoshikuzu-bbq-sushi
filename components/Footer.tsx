"use client";

import Image from "next/image";
import { assets } from "@/lib/assets";
import { copy, menuHref, navigation, restaurant } from "@/lib/content";
import type { RestaurantLegalLinks } from "@/lib/restaurant-legal";
import { useLanguage } from "./LanguageProvider";

export function Footer({ legalLinks, onMenuPage = false }: { legalLinks: RestaurantLegalLinks; onMenuPage?: boolean }) {
  const { language } = useLanguage();
  const homeTarget = (href: string) => onMenuPage && href.startsWith("#") ? `/${href}` : href;
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="brand-link" href={homeTarget("#inicio")} aria-label={copy.home[language]}>
          <Image src={assets.lockup} alt="" width={404} height={80} sizes="9.5rem" />
        </a>
        <nav aria-label={copy.footerNavigation[language]}>
          {navigation.map(({ href, label }) => <a key={href} href={homeTarget(href)} aria-current={onMenuPage && href === menuHref ? "page" : undefined}>{label[language]}</a>)}
          <a href={homeTarget("#opinioes")}>{copy.reviews[language]}</a>
        </nav>
        <address>
          <span>{restaurant.address}</span>
          <a href={restaurant.phoneHref}>{restaurant.phone}</a>
        </address>
      </div>
      <div className="shell">
        <div className="footer-bottom">
          <div className="footer-credit">
            <p>© 2026 {restaurant.name}. {copy.rightsReserved[language]}</p>
            <p>{copy.poweredBy[language]} <a href={restaurant.poweredByUrl}>Intelis</a></p>
          </div>
          <nav aria-label={copy.footerLegal[language]}>
            <a href={restaurant.complaintsBookUrl}>{copy.complaintsBook[language]}</a>
            {legalLinks.terms && <a href={legalLinks.terms}>{copy.termsAndConditions[language]}</a>}
            {legalLinks.privacy && <a href={legalLinks.privacy}>{copy.privacyPolicy[language]}</a>}
          </nav>
        </div>
      </div>
    </footer>
  );
}
