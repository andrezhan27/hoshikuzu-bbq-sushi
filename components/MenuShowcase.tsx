"use client";

import { animate } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, type PointerEvent, type WheelEvent } from "react";
import { menuRows } from "@/lib/assets";
import { copy, menuHref } from "@/lib/content";
import { menuPhotoSrc, menuPhotoSrcSet } from "@/lib/menu-photos";
import { Text, useLanguage } from "./LanguageProvider";
import { SectionEmbers } from "./SectionEmbers";

const nativeScrollIdleDelay = 80;

function MenuRow({ photos, row }: { photos: (typeof menuRows)[number]; row: number }) {
  const { language } = useLanguage();
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ pointerId: number; x: number; time: number; velocity: number } | null>(null);
  const momentum = useRef<ReturnType<typeof animate> | null>(null);
  const pauseAutoplay = useRef<(() => void) | null>(null);
  const resumeAutoplay = useRef<(() => void) | null>(null);
  const label = row === 0 ? copy.bbqRow : copy.sushiRow;
  const sizes = row === 0 ? "max(28vw, 11rem)" : "max(23vw, clamp(10rem, 25vw, 21rem))";

  useEffect(() => {
    const scroller = rowRef.current;
    const track = trackRef.current;
    const sequence = sequenceRef.current;
    if (!scroller || !track || !sequence) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const loopDuration = row === 0 ? 50_000 : 68_000;
    let cycle = sequence.getBoundingClientRect().width;
    let lastScroll = scroller.scrollLeft;
    let animation: Animation | null = null;
    let resumeTimer = 0;
    let visible = false;

    const scrollTo = (position: number) => {
      scroller.scrollLeft = position;
      lastScroll = scroller.scrollLeft;
    };

    const cycleOffset = (position: number) => {
      const offset = ((position % cycle) + cycle) % cycle;
      // The browser can round a scroll position to either side of the loop boundary.
      return offset < 1 || cycle - offset < 1 ? 0 : offset;
    };

    const startAutoplay = () => {
      window.clearTimeout(resumeTimer);
      if (!visible || reducedMotion.matches || animation || drag.current || momentum.current) return;

      const start = cycle + cycleOffset(scroller.scrollLeft);
      const distance = 2 * cycle - start;
      scrollTo(start);
      animation = track.animate(
        [{ transform: "translateX(0)" }, { transform: `translateX(${-distance}px)` }],
        { duration: distance * loopDuration / cycle, fill: "forwards" },
      );
      animation.onfinish = () => {
        animation?.cancel();
        animation = null;
        scrollTo(cycle);
        startAutoplay();
      };
    };

    function autoplayDistance() {
      return Number(animation?.currentTime ?? 0) * cycle / loopDuration;
    }

    const stopAutoplay = () => {
      window.clearTimeout(resumeTimer);
      if (!animation) return;

      // Transfer the visible offset to native scrolling before handling input.
      const position = scroller.scrollLeft + autoplayDistance();
      animation.cancel();
      animation = null;
      scrollTo(position);
    };

    const handleScroll = () => {
      if (scroller.scrollLeft === lastScroll) return;
      lastScroll = scroller.scrollLeft;
      stopAutoplay();
      if (visible && !reducedMotion.matches && !drag.current && !momentum.current) {
        resumeTimer = window.setTimeout(startAutoplay, nativeScrollIdleDelay);
      }
    };

    const syncReducedMotion = () => {
      if (reducedMotion.matches) stopMomentum();

      const offset = cycleOffset(lastScroll + autoplayDistance());
      stopAutoplay();
      scrollTo(reducedMotion.matches ? offset : cycle + offset);
      startAutoplay();
    };

    syncReducedMotion();
    pauseAutoplay.current = stopAutoplay;
    resumeAutoplay.current = startAutoplay;
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startAutoplay();
      else stopAutoplay();
    });
    const resize = new ResizeObserver(() => {
      const width = sequence.getBoundingClientRect().width;
      if (width === cycle) return;

      stopAutoplay();
      const offset = cycleOffset(scroller.scrollLeft);
      cycle = width;
      if (!reducedMotion.matches) scrollTo(cycle + Math.min(offset, cycle - 1));
      startAutoplay();
    });
    visibility.observe(scroller);
    resize.observe(sequence);
    scroller.addEventListener("scroll", handleScroll);
    reducedMotion.addEventListener("change", syncReducedMotion);
    return () => {
      stopMomentum();
      stopAutoplay();
      pauseAutoplay.current = null;
      resumeAutoplay.current = null;
      visibility.disconnect();
      resize.disconnect();
      scroller.removeEventListener("scroll", handleScroll);
      reducedMotion.removeEventListener("change", syncReducedMotion);
    };
  }, [row]);

  function stopMomentum() {
    momentum.current?.stop();
    momentum.current = null;
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    stopMomentum();
    pauseAutoplay.current?.();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointerId: event.pointerId, x: event.clientX, time: event.timeStamp, velocity: 0 };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const pointer = drag.current;
    if (pointer?.pointerId !== event.pointerId) return;

    const distance = pointer.x - event.clientX;
    event.currentTarget.scrollLeft += distance;
    pointer.velocity = distance * 1000 / Math.max(1, event.timeStamp - pointer.time);
    pointer.x = event.clientX;
    pointer.time = event.timeStamp;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const pointer = drag.current;
    if (pointer?.pointerId !== event.pointerId) return;
    drag.current = null;

    if (
      event.timeStamp - pointer.time > 90 ||
      Math.abs(pointer.velocity) < 40 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      resumeAutoplay.current?.();
      return;
    }

    const scroller = event.currentTarget;
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    const start = scroller.scrollLeft;
    const target = Math.max(0, Math.min(maxScroll, start + pointer.velocity * 0.4));
    if (target === start) {
      resumeAutoplay.current?.();
      return;
    }

    momentum.current = animate(start, target, {
      type: "inertia",
      velocity: pointer.velocity,
      timeConstant: 240,
      modifyTarget: () => target,
      onUpdate: (position) => { scroller.scrollLeft = position; },
      onComplete: () => {
        momentum.current = null;
        resumeAutoplay.current?.();
      },
    });
  }

  function cancelDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    resumeAutoplay.current?.();
  }

  function interruptMomentum() {
    if (!momentum.current) return;
    stopMomentum();
    resumeAutoplay.current?.();
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (event.deltaX || (event.shiftKey && event.deltaY)) interruptMomentum();
  }

  return (
    <div
      ref={rowRef}
      className={row === 0 ? "menu-row" : "menu-row menu-row-sushi"}
      role="region"
      tabIndex={0}
      aria-label={label[language]}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={cancelDrag}
      onLostPointerCapture={cancelDrag}
      onWheel={handleWheel}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") interruptMomentum();
      }}
    >
      <div className="menu-track" ref={trackRef}>
        {[true, false, true].map((duplicate, group) => (
          <ul ref={duplicate ? undefined : sequenceRef} key={group} role="list" aria-hidden={duplicate || undefined}>
            {photos.map((photo) => (
              <li className="photo-frame food-tile" key={photo.id}>
                <picture>
                  <source type="image/webp" sizes={sizes} srcSet={menuPhotoSrcSet(photo.id)} />
                  <Image src={menuPhotoSrc(photo.id)} alt={duplicate ? "" : photo.alt[language]} fill unoptimized draggable={false} />
                </picture>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function MenuShowcase() {
  return (
    <section id="menu" className="menu-section section-pad" tabIndex={-1} aria-labelledby="menu-title">
      <SectionEmbers variant="drift" />
      <div className="shell section-head menu-head">
        <div>
          <p className="eyebrow"><Text value={copy.menu} /></p>
          <h2 className="display-title" id="menu-title"><Text value={copy.menuTitle} /></h2>
          <p className="body-copy"><Text value={copy.menuBody} /></p>
        </div>
        <Link className="button button-outline" href={menuHref}>
          <Text value={copy.viewMenu} />
          <ArrowRight size={17} strokeWidth={1.6} aria-hidden />
        </Link>
      </div>
      <div className="menu-rows">
        {menuRows.map((photos, row) => <MenuRow key={row} photos={photos} row={row} />)}
      </div>
    </section>
  );
}
