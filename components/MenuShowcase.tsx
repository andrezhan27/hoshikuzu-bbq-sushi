"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { menuRows } from "@/lib/assets";
import { copy, restaurant } from "@/lib/content";
import { Text, useLanguage } from "./LanguageProvider";

export function MenuShowcase() {
  const { language } = useLanguage();
  const [paused, setPaused] = useState(false);

  return (
    <section id="menu" className="menu-section section-pad" tabIndex={-1} aria-labelledby="menu-title">
      <div className="shell section-head menu-head">
        <div>
          <h2 className="display-title" id="menu-title"><Text value={copy.menuTitle} /></h2>
          <p className="body-copy"><Text value={copy.menuBody} /></p>
        </div>
        <div className="menu-actions">
          {restaurant.menuUrl && <a className="button button-glass" href={restaurant.menuUrl}><Text value={copy.viewMenu} /></a>}
          <button
            className="button button-glass menu-motion-button"
            type="button"
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
            <Text value={paused ? copy.play : copy.pause} />
          </button>
        </div>
      </div>
      <div className="menu-motion" data-paused={paused}>
        {menuRows.map((photos, row) => {
          const label = row === 0 ? copy.bbqRow : copy.sushiRow;
          return (
            <div className={`menu-row menu-row-${row + 1}`} key={row} role="region" tabIndex={0} aria-label={label[language]}>
              <div className="menu-track">
                {[0, 1, 2].map((group) => (
                  <ul key={group} className="menu-sequence" role="list" aria-hidden={group > 0 || undefined}>
                    {photos.map((photo) => (
                      <li className="photo-frame food-tile" key={photo.src}>
                        <Image
                          src={photo.src}
                          alt={group === 0 ? photo.alt[language] : ""}
                          width={photo.width}
                          height={photo.height}
                          sizes="(min-width: 80rem) 25vw, (min-width: 40rem) 26vw, 11rem"
                          style={{ objectPosition: photo.position }}
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {menuRows.some((row) => row.some((photo) => photo.source)) && (
        <p className="shell menu-caption"><Text value={copy.menuPhotos} /></p>
      )}
    </section>
  );
}
