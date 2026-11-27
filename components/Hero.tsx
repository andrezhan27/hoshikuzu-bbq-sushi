import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { assets } from "@/lib/assets";
import { copy, menuHref, restaurant } from "@/lib/content";
import { Text } from "./LanguageProvider";
import { BookingButton } from "./BookingButton";

const heroImageProps = { alt: "", fill: true, sizes: "100vw" };
const { props: desktopPhoto } = getImageProps({ ...heroImageProps, src: assets.heroDesktop });
const { props: mobilePhoto } = getImageProps({ ...heroImageProps, src: assets.heroMobile });

export function Hero() {
  return (
    <section id="inicio" tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <picture className="hero-photo">
        <source media="(min-width: 48rem)" srcSet={desktopPhoto.srcSet} sizes={desktopPhoto.sizes} />
        <img {...mobilePhoto} alt="" fetchPriority="high" loading="eager" />
      </picture>
      <div className="hero-shade" aria-hidden />
      <div className="hero-embers" aria-hidden>
        <Image src={assets.embers} alt="" width={2172} height={724} sizes="(min-width: 48rem) 72vw, 155vw" />
      </div>
      <div className="hero-content">
        <Image className="hero-logo" src={assets.logo} alt={restaurant.name} width={466} height={277} sizes="clamp(8.75rem, 44vw, 13.25rem)" loading="eager" />
        <h1 id="hero-title" className="hero-descriptor"><Text value={copy.heroTitle} /></h1>
        <div className="hero-actions">
          <BookingButton />
          <Link className="button button-outline" href={menuHref}>
            <Text value={copy.viewMenu} />
            <ArrowRight size={17} strokeWidth={1.6} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
