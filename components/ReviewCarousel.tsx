"use client";

import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useState, type KeyboardEvent } from "react";
import { copy, reviewContent } from "@/lib/content";
import { Text, useLanguage } from "./LanguageProvider";

const reviews = reviewContent.entries;
const wrap = (position: number) => ((position % reviews.length) + reviews.length) % reviews.length;
const dragTransition = { duration: 0.46, ease: [0.22, 1, 0.36, 1] as const };

export function ReviewCarousel() {
  const { language } = useLanguage();
  const [position, setPosition] = useState(0);
  const offset = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const index = wrap(position);

  function move(direction: number) {
    setPosition((current) => current + direction);
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  return (
    <div className="review-carousel" role="group" aria-roledescription={copy.reviewCarousel[language]} aria-labelledby="review-title">
      <motion.div
        className="review-viewport"
        tabIndex={0}
        onKeyDown={handleKeys}
        onPan={(_, info) => {
          if (!reducedMotion) offset.set(Math.min(160, Math.max(-160, info.offset.x * 0.72)));
        }}
        onPanEnd={(_, info) => {
          const distance = info.offset.x;
          if (Math.abs(distance) >= 48 || (Math.abs(distance) >= 15 && Math.abs(info.velocity.x) >= 450)) {
            move(distance < 0 ? 1 : -1);
          }
          if (!reducedMotion) void animate(offset, 0, dragTransition);
        }}
      >
        <motion.div className="review-drag-layer" style={{ x: offset }}>
          {[-2, -1, 0, 1, 2].map((relative) => {
            // The position stays continuous when the data index wraps.
            const slide = position + relative;
            const reviewIndex = wrap(slide);
            return (
              <div
                key={slide}
                className="review-slot"
                data-active={relative === 0 || undefined}
                style={{ transform: `translateX(${relative * 100}%)` }}
              >
                <div
                  className="review-card liquid-glass glass-accent"
                  role="group"
                  aria-hidden={relative !== 0 || undefined}
                  aria-roledescription={copy.reviewSlide[language]}
                  aria-label={`${reviewIndex + 1} / ${reviews.length}`}
                >
                  {reviewContent.isSample && (
                    <div className="review-stars" role="img" aria-label={copy.sampleRating[language]}>
                      {Array.from({ length: 5 }, (_, star) => <Star key={star} size={14} fill="currentColor" aria-hidden />)}
                    </div>
                  )}
                  <blockquote>{reviews[reviewIndex][language]}</blockquote>
                  {reviewContent.isSample && <p className="review-sample"><Text value={copy.reviewSample} /></p>}
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>

      <div className="review-controls" onKeyDown={handleKeys}>
        <button className="icon-button review-arrow liquid-glass" type="button" aria-label={copy.previous[language]} onClick={() => move(-1)}>
          <ArrowLeft size={19} aria-hidden />
        </button>
        <span className="review-count" aria-hidden>{index + 1} / {reviews.length}</span>
        <button className="icon-button review-arrow liquid-glass" type="button" aria-label={copy.next[language]} onClick={() => move(1)}>
          <ArrowRight size={19} aria-hidden />
        </button>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {index + 1} / {reviews.length}. {reviews[index][language]}
      </p>
    </div>
  );
}
