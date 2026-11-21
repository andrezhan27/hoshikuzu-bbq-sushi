import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { assets } from "@/lib/assets";
import { copy, restaurant } from "@/lib/content";
import { Text } from "./LanguageProvider";
import { BookingButton, FlameDrift } from "./HeroMotion";

const flames = [assets.wideFlame, assets.sweepingFlame, assets.wideFlame, assets.sweepingFlame, assets.wideFlame];

export function Hero() {
  return (
    <section id="inicio" tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <div className="hero-photo" aria-hidden>
        <Image src={assets.hero} alt="" fill fetchPriority="high" loading="eager" sizes="(min-width: 40rem) 77vw, 100vw" />
      </div>
      <div className="hero-shade" aria-hidden />
      <FlameDrift>
        {flames.map((src, index) => (
          <div className={`hero-flame hero-flame-${index + 1}`} key={index}>
            <Image src={src} alt="" width={2172} height={724} sizes="(min-width: 60rem) 54vw, 80vw" />
          </div>
        ))}
      </FlameDrift>
      <div className="hero-content">
        <h1 id="hero-title">
          <Image src={assets.goldLogo} alt={restaurant.name} width={466} height={277} loading="eager" />
        </h1>
        <p className="hero-descriptor"><Text value={copy.cuisine} /></p>
        <div className="hero-actions">
          <BookingButton />
          <a className="button button-glass" href="#menu">
            <Text value={copy.viewMenu} />
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
      <div className="hero-bottom shell">
        <span className="hero-location">
          <MapPin size={14} aria-hidden />
          <Text value={copy.location} />
        </span>
        <a href="#conceito" className="hero-scroll">
          <span><Text value={copy.scroll} /></span>
          <ArrowDown size={16} aria-hidden />
        </a>
      </div>
    </section>
  );
}
