import Image from "next/image";
import { Moon, Sun, Ticket, Utensils } from "lucide-react";
import { assets } from "@/lib/assets";
import { copy, prices, pricingConditions, promotionTerms } from "@/lib/content";
import { Text } from "./LanguageProvider";

const priceIcons = [Sun, Moon, Utensils];

export function PricingSection() {
  return (
    <section className="pricing-section section-pad" id="precos" tabIndex={-1} aria-labelledby="pricing-title">
      <div className="shell pricing-container">
        <div className="centered-heading">
          <h2 className="display-title" id="pricing-title"><Text value={copy.pricingTitle} /></h2>
        </div>
        <ul className="pricing-grid" role="list">
          {prices.map(({ label, price, details }, index) => {
            const Icon = priceIcons[index];
            return (
              <li key={label.pt} className="price-card">
                <Icon size={23} strokeWidth={1.5} aria-hidden />
                <h3><Text value={label} /></h3>
                <p><Text value={price ?? copy.pricePending} /></p>
                {details && <p><Text value={details} /></p>}
              </li>
            );
          })}
        </ul>
        {pricingConditions && <p className="body-copy pricing-conditions"><Text value={pricingConditions} /></p>}
        <article className="promotion">
          <div className="promotion-image photo-frame" aria-hidden>
            <Image src={assets.promotion} alt="" fill sizes="(min-width: 75rem) 600px, (min-width: 51rem) 48vw, 90vw" />
            <div className="promotion-ticket"><Ticket size={24} strokeWidth={1.4} /></div>
          </div>
          <div className="promotion-copy">
            <p className="eyebrow"><Text value={copy.promotionLabel} /></p>
            <h3><Text value={copy.promotionTitle} /></h3>
            {promotionTerms && <p className="body-copy"><Text value={promotionTerms} /></p>}
          </div>
        </article>
      </div>
    </section>
  );
}
