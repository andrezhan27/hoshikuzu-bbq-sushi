import { assets } from "@/lib/assets";
import { copy } from "@/lib/content";
import { LocalizedImage, Text } from "./LanguageProvider";
import { SectionEmbers } from "./SectionEmbers";

export function ConceptSection() {
  return (
    <section className="concept-section section-pad" id="conceito" tabIndex={-1} aria-labelledby="concept-title">
      <SectionEmbers variant="arc" />
      <div className="shell concept-container">
        <div className="concept-layout">
          <div className="concept-copy">
            <p className="eyebrow"><Text value={copy.concept} /></p>
            <h2 className="display-title" id="concept-title">
              <Text value={copy.conceptTitle} /> <em><Text value={copy.conceptTitleAccent} /></em>
            </h2>
            <p className="body-copy"><Text value={copy.conceptBody} /></p>
          </div>
          <div className="concept-image photo-frame">
            <LocalizedImage src={assets.entrance} alt={copy.conceptImage} fill sizes="(min-width: 80rem) 660px, (min-width: 57rem) 52vw, 90vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
