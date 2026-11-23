import { Clock3, Instagram, MapPin, Music2, Phone } from "lucide-react";
import { copy, restaurant } from "@/lib/content";
import { Text } from "./LanguageProvider";

export function ContactSection() {
  return (
    <section className="contact-section section-pad" id="contactos" tabIndex={-1} aria-labelledby="contact-title">
      <div className="shell contact-container">
        <div className="contact-intro">
          <p className="eyebrow"><Text value={copy.contact} /></p>
          <h2 className="display-title" id="contact-title"><Text value={copy.contactTitle} /></h2>
        </div>
        <div className="contact-layout">
          <iframe
            className="contact-map"
            src={restaurant.mapEmbedUrl}
            title="Hoshikuzu BBQ Sushi · Google Maps"
            width={600}
            height={450}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <div className="contact-details">
            <div className="contact-block">
              <MapPin aria-hidden size={20} />
              <div>
                <h3><Text value={copy.address} /></h3>
                <address><a className="contact-link" href={restaurant.directions}>{restaurant.address}</a></address>
              </div>
            </div>
            <div className="contact-block">
              <Phone aria-hidden size={20} />
              <div>
                <h3><Text value={copy.phone} /></h3>
                <a className="contact-link" href={restaurant.phoneHref}>{restaurant.phone}</a>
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
            <a className="liquid-glass" href={restaurant.instagram}><Instagram size={25} aria-hidden /><span><Text value={copy.instagram} /></span></a>
            <a className="liquid-glass" href={restaurant.tiktok}><Music2 size={25} aria-hidden /><span><Text value={copy.tiktok} /></span></a>
          </div>
        </aside>
      </div>
    </section>
  );
}
