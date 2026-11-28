import Link from "next/link";
import { Text } from "./LanguageProvider";
import { bookingHref, copy } from "@/lib/content";

export function BookingButton() {
  return (
    <Link href={bookingHref} className="button button-primary">
      <Text value={copy.book} />
    </Link>
  );
}
