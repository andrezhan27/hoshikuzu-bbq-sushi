import type { Metadata } from "next";
import { Text } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { copy, restaurant } from "@/lib/content";

export const metadata: Metadata = { title: "Reservas | Hoshikuzu" };

export default function ReservationPage() {
  return (
    <div className="reservation-page">
      <a className="skip-link" href="#conteudo"><Text value={copy.skip} /></a>
      <Navbar page="reservation" />
      <main className="reservation-content" id="conteudo" tabIndex={-1}>
        <h1 className="sr-only"><Text value={copy.reservationTitle} /></h1>
        <iframe
          className="block h-full w-full border-0"
          loading="eager"
          src={restaurant.reservationWidgetUrl}
          title="Hoshikuzu Reservas"
        />
      </main>
    </div>
  );
}
