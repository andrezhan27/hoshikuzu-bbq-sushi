import Image from "next/image";
import { assets } from "@/lib/assets";
import { copy, restaurant } from "@/lib/content";
import { Text } from "./LanguageProvider";
import { ReviewCarousel } from "./ReviewCarousel";
import { SectionEmbers } from "./SectionEmbers";

export function ReviewsSection() {
  return (
    <section className="reviews-section section-pad" id="opinioes" tabIndex={-1} aria-labelledby="review-title">
      <div className="review-background" aria-hidden>
        <Image src={assets.review} alt="" fill sizes="100vw" />
      </div>
      <SectionEmbers variant="drift" />
      <div className="shell centered-heading">
        <p className="eyebrow"><Text value={copy.reviews} /></p>
        <h2 className="display-title" id="review-title"><Text value={copy.reviewTitle} /></h2>
      </div>
      <ReviewCarousel />
      <a className="review-google" href={restaurant.directions}>
        <Image src={assets.googleMark} alt="" width={20} height={20} />
        <Text value={copy.reviewsOnGoogle} />
      </a>
    </section>
  );
}
