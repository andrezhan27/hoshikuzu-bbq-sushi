import Image from "next/image";
import { assets } from "@/lib/assets";
import { copy, prices, pricingConditions, promotionTerms } from "@/lib/content";
import { Text } from "./LanguageProvider";
import { SectionEmbers } from "./SectionEmbers";

export function PricingSection() {
  return (
    <section className="pricing-section section-pad" id="precos" tabIndex={-1} aria-labelledby="pricing-title">
      <SectionEmbers variant="arc" />
      <div className="shell feature-container">
        <div className="centered-heading">
          <h2 className="display-title" id="pricing-title"><Text value={copy.pricingTitle} /></h2>
        </div>
        <table className="pricing-table" aria-labelledby="pricing-title">
          <thead>
            <tr>
              <th scope="col"><Text value={copy.serviceColumn} /></th>
              <th scope="col"><Text value={copy.adultColumn} /></th>
              <th scope="col">
                <Text value={copy.childColumn} />
                <small><Text value={copy.childAgeRange} /></small>
              </th>
            </tr>
          </thead>
          <tbody>
            {prices.map(({ label, adultPrice, childPrice, details }) => (
              <tr key={label.pt}>
                <th scope="row">
                  <Text value={label} />
                  {details && <small><Text value={details} /></small>}
                </th>
                <td><Text value={adultPrice} /></td>
                <td><Text value={childPrice} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {pricingConditions && <p className="body-copy pricing-conditions"><Text value={pricingConditions} /></p>}
        <article className="feature-card promotion liquid-glass">
          <div className="feature-image photo-frame" aria-hidden>
            <Image src={assets.promotion} alt="" fill sizes="(min-width: 90rem) 730px, (min-width: 51rem) 51vw, 90vw" />
          </div>
          <div className="feature-copy">
            <p className="eyebrow"><Text value={copy.promotionLabel} /></p>
            <h3 className="feature-title">
              <Text value={copy.promotionTitle} /> <span><Text value={copy.promotionTitleAccent} /></span>
            </h3>
            {promotionTerms && <p className="body-copy"><Text value={promotionTerms} /></p>}
          </div>
        </article>
      </div>
    </section>
  );
}
