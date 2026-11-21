import { ArrowUpRight, Clock3, Instagram, MapPin, Music2, Phone } from "lucide-react";
import { copy, restaurant } from "@/lib/content";
import { Text } from "./LanguageProvider";

export function ContactSection() {
  return (
    <section className="contact-section section-pad" id="contactos" tabIndex={-1} aria-labelledby="contact-title">
      <div className="shell contact-container">
        <div className="contact-layout">
          <div className="contact-intro">
            <p className="eyebrow"><Text value={copy.contact} /></p>
            <h2 className="display-title" id="contact-title"><Text value={copy.contactTitle} /></h2>
            <div className="contact-actions">
              <a className="button button-gold" href={restaurant.phoneHref}><Phone size={15} aria-hidden /><Text value={copy.call} /></a>
              <a className="button button-glass" href={restaurant.directions}><MapPin size={16} aria-hidden /><Text value={copy.directions} /></a>
            </div>
          </div>
          <div className="contact-details">
            <div className="contact-block">
              <MapPin aria-hidden size={20} />
              <div>
                <h3><Text value={copy.address} /></h3>
                <address>{restaurant.address}</address>
                <a className="contact-phone" href={restaurant.phoneHref}>{restaurant.phone}</a>
              </div>
            </div>
            <div className="contact-block">
              <Clock3 aria-hidden size={20} />
              <div>
                <h3><Text value={copy.hours} /></h3>
                <dl className="opening-hours">
                  <div>
                    <dt><Text value={copy.monday} /></dt>
                    <dd>{restaurant.hours.monday} <small><Text value={copy.continuous} /></small></dd>
                  </div>
                  <div>
                    <dt><Text value={copy.restOfWeek} /></dt>
                    <dd><Text value={restaurant.hours.restOfWeek} /></dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <aside className="social-card">
          <h3><Text value={copy.socials} /></h3>
          <div className="social-links">
            <a href={restaurant.instagram}><Instagram size={17} aria-hidden /><span><Text value={copy.instagram} /></span><ArrowUpRight size={15} aria-hidden /></a>
            <a href={restaurant.tiktok}><Music2 size={17} aria-hidden /><span><Text value={copy.tiktok} /></span><ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </aside>
      </div>
    </section>
  );
}
