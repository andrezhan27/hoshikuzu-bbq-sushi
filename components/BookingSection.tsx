import Image from "next/image";
import { marbledSteak } from "@/lib/assets";
import { copy } from "@/lib/content";
import { BookingButton } from "./HeroMotion";
import { Text } from "./LanguageProvider";
import { SectionEmbers } from "./SectionEmbers";

export function BookingSection() {
  return (
    <section className="booking-section section-pad" id="reservas" aria-labelledby="booking-title">
      <div className="shell feature-container">
        <div className="feature-card booking-card liquid-glass">
          <div className="feature-image photo-frame" aria-hidden>
            <Image src={marbledSteak.src} alt="" fill sizes="(min-width: 90rem) 730px, (min-width: 51rem) 51vw, 90vw" />
          </div>
          <div className="feature-copy">
            <SectionEmbers variant="clusters" />
            <p className="eyebrow"><Text value={copy.reservationTitle} /></p>
            <h2 className="feature-title" id="booking-title">
              <Text value={copy.bookingTitle} /> <span><Text value={copy.bookingLocation} /></span>
            </h2>
            <BookingButton withCalendar />
          </div>
        </div>
      </div>
    </section>
  );
}
