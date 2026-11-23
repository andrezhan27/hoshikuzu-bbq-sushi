"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Text } from "./LanguageProvider";
import { bookingHref, copy } from "@/lib/content";

export function BookingButton({ withCalendar = false }: { withCalendar?: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 330, damping: 23 };
  const visualX = useSpring(x, spring);
  const visualY = useSpring(y, spring);

  return (
    <Link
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
      <motion.span className="button-face liquid-glass glass-accent" style={{ x: visualX, y: visualY }}>
        {withCalendar && <CalendarDays size={17} aria-hidden />}
        <Text value={copy.book} />
      </motion.span>
    </Link>
  );
}
