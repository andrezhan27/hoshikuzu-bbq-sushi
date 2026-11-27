import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Text } from "./LanguageProvider";
import { bookingHref, copy } from "@/lib/content";

export function BookingButton() {
  return (
    <Link href={bookingHref} className="button button-primary">
      <Text value={copy.book} />
      <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden />
    </Link>
  );
}
