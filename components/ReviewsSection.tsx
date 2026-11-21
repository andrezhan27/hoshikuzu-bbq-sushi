import Image from "next/image";
import { assets } from "@/lib/assets";
import { copy } from "@/lib/content";
import { Text } from "./LanguageProvider";
import { ReviewCarousel } from "./ReviewCarousel";

export function ReviewsSection() {
  return (
    <section className="reviews-section section-pad" id="opinioes" tabIndex={-1} aria-labelledby="review-title">
      <div className="review-background" aria-hidden>
        <Image src={assets.review} alt="" fill sizes="100vw" />
      </div>
      <div className="shell centered-heading">
        <p className="eyebrow"><Text value={copy.reviews} /></p>
        <h2 className="display-title" id="review-title"><Text value={copy.reviewTitle} /></h2>
      </div>
      <ReviewCarousel />
    </section>
  );
}
