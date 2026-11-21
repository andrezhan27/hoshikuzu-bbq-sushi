"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Text } from "./LanguageProvider";
import { bookingHref, copy } from "@/lib/content";

export function FlameDrift({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (scroll) => {
    if (!scroll || typeof window === "undefined") return 0;
    return Math.min(1, Math.max(0, scroll / (window.innerHeight * 0.85))) * 24;
  });
  return <motion.div className="hero-flames" style={{ y }} aria-hidden>{children}</motion.div>;
}

export function BookingButton() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 330, damping: 23 };
  const visualX = useSpring(x, spring);
  const visualY = useSpring(y, spring);

  return (
    <a
      href={bookingHref}
      className="button button-magnetic"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - bounds.left - bounds.width / 2) * 0.09);
        y.set((event.clientY - bounds.top - bounds.height / 2) * 0.17);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      <motion.span className="button-face" style={{ x: visualX, y: visualY }}>
        <Text value={copy.book} />
        <ArrowUpRight size={16} aria-hidden />
      </motion.span>
    </a>
  );
}
