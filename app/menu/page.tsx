import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { Footer } from "@/components/Footer";
import { LocalizedImage, Text } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { copy, menuHref, restaurant } from "@/lib/content";
import { menuCategories, menuCopy, menuGroups, type MenuCategory, type MenuDish } from "@/lib/menu";
import { getRestaurantLegalLinks } from "@/lib/restaurant-legal";
import { MenuNavigation } from "./MenuNavigation";
import "./menu.css";

export const metadata: Metadata = {
  title: "Menu | Hoshikuzu BBQ & Sushi",
  description: "Veja os pratos do Hoshikuzu, do churrasco coreano ao sushi, na Abóboda.",
  alternates: { canonical: menuHref },
};

const categoryGroups = menuGroups.map(({ id, name, categories }) => ({
  id,
  name,
  categories: categories.map(({ id, name }) => ({ id, name })),
}));

const dishSizes = [
  "(max-width: 600px) calc(100vw - 40px)",
  "(max-width: 1023px) calc((100vw - 76px) / 2)",
  "(max-width: 1279px) calc((100vw - 352px) / 2)",
  "(min-width: 1420px) 348px",
  "calc((100vw - 376px) / 3)",
].join(", ");

const dishPhotoWidths = [320, 400, 560, 750, 960, 1200, 1440] as const;

function dishPhotoSrc(photo: number, width: (typeof dishPhotoWidths)[number]) {
  return `/images/menu-charcoal-v3/${width}/DSCF${photo}.webp`;
}

function DishCard({ dish, category, eager }: { dish: MenuDish; category: MenuCategory; eager: boolean }) {
  const photo = dish.photo;

  return (
    <li className={photo ? undefined : "menu-dish-text"}>
      {photo && (
        <picture className="photo-frame menu-dish-photo">
          <source
            type="image/webp"
            sizes={dishSizes}
            srcSet={dishPhotoWidths.map((width) => `${dishPhotoSrc(photo, width)} ${width}w`).join(", ")}
          />
          <LocalizedImage
            src={dishPhotoSrc(photo, 750)}
            alt={dish.alt ?? dish.name}
            fill
            unoptimized
            loading={eager ? "eager" : "lazy"}
          />
        </picture>
      )}
      <div className="menu-dish-caption">
        {dish.isNew && <span className="menu-dish-badge"><Text value={menuCopy.newDish} /></span>}
        {photo && <p className="menu-kicker"><Text value={category.name} /></p>}
        <h3><Text value={dish.name} /></h3>
      </div>
      {(dish.description || dish.dietary || dish.price) && (
        <div className="menu-dish-details">
          {dish.description && <p><Text value={dish.description} /></p>}
          {dish.dietary && <p><Text value={dish.dietary} /></p>}
          {dish.price && <p className="menu-dish-price"><Text value={dish.price} /></p>}
        </div>
      )}
    </li>
  );
}

export default async function MenuPage() {
  const legalLinks = await getRestaurantLegalLinks();

  return (
    <>
      <a className="skip-link" href="#conteudo"><Text value={copy.skip} /></a>
      <Navbar page="menu" />
      <main id="conteudo" className="menu-page" tabIndex={-1}>
        <div className="menu-title-row">
          <h1><Text value={copy.menu} /></h1>
          <Link className="button button-outline menu-home-link" href="/">
            <ArrowLeft size={17} strokeWidth={1.6} aria-hidden />
            <span className="menu-home-full"><Text value={menuCopy.back} /></span>
            <span className="menu-home-short"><Text value={menuCopy.home} /></span>
          </Link>
        </div>
        <div className="menu-browser">
          <MenuNavigation groups={categoryGroups} />
          <div className="menu-content">
            {menuCategories.map((category, index) => (
              <section className="menu-category" aria-labelledby={`${category.id}-title`} id={category.id} key={category.id} tabIndex={-1}>
                <header className="menu-category-heading">
                  <p className="menu-kicker">{String(index + 1).padStart(2, "0")} / <Text value={menuCopy.eyebrow} /></p>
                  <h2 id={`${category.id}-title`}><Text value={category.name} /></h2>
                  {category.description && <p className="menu-category-description"><Text value={category.description} /></p>}
                </header>
                <ul className="menu-dish-grid" role="list">
                  {category.dishes.map((dish, dishIndex) => (
                    <DishCard key={dish.photo ?? dish.name.pt} dish={dish} category={category} eager={index === 0 && dishIndex < 3} />
                  ))}
                </ul>
              </section>
            ))}
            <section className="menu-closing" aria-labelledby="menu-allergens">
              <div>
                <h2 id="menu-allergens"><Text value={menuCopy.allergens} /></h2>
                <p><Text value={menuCopy.allergensNote} /></p>
                <div className="menu-reference-links">
                  <Link className="contact-link" href="/#precos"><Text value={copy.pricingTitle} /></Link>
                  {restaurant.menuUrl && restaurant.menuUrl !== menuHref && (
                    <a className="contact-link" href={restaurant.menuUrl}><Text value={menuCopy.document} /></a>
                  )}
                </div>
              </div>
              <div className="menu-closing-actions">
                <BookingButton />
                <Link className="contact-link" href="/#contactos"><Text value={copy.contact} /></Link>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer legalLinks={legalLinks} onMenuPage />
    </>
  );
}
