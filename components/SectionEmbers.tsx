import Image from "next/image";
import { sectionEmbers } from "@/lib/assets";

export function SectionEmbers({ variant }: { variant: keyof typeof sectionEmbers }) {
  return (
    <div className={`section-embers section-embers-${variant}`} aria-hidden>
      <Image {...sectionEmbers[variant]} alt="" />
    </div>
  );
}
