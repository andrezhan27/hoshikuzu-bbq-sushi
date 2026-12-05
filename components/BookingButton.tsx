import { Text } from "./LanguageProvider";
import { bookingHref, copy } from "@/lib/content";

export function BookingButton() {
  return (
    <a href={bookingHref} className="button button-primary">
      <Text value={copy.book} />
    </a>
  );
}
