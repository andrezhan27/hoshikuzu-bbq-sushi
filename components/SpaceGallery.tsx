import { venuePhotos } from "@/lib/assets";
import { copy } from "@/lib/content";
import { LocalizedImage, Text } from "./LanguageProvider";
import { SectionEmbers } from "./SectionEmbers";

export function SpaceGallery() {
  return (
    <section className="space-section section-pad" id="espaco" tabIndex={-1} aria-labelledby="space-title">
      <SectionEmbers variant="clusters" />
      <div className="shell space-container">
        <div className="section-head">
          <div>
            <p className="eyebrow"><Text value={copy.space} /></p>
            <h2 className="display-title" id="space-title"><Text value={copy.spaceTitle} /></h2>
          </div>
          <p className="body-copy"><Text value={copy.spaceBody} /></p>
        </div>
        <ul className="space-grid" role="list">
          {venuePhotos.map(({ src, position, alt, desktopOnly }) => (
            <li className={desktopOnly ? "photo-frame space-photo space-photo-desktop" : "photo-frame space-photo"} key={src}>
              <LocalizedImage src={src} alt={alt} fill style={{ objectPosition: position }}
                sizes="(min-width: 90rem) 422px, (min-width: 48rem) 29vw, 46vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
