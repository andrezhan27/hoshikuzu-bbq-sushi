import entrance from "@/public/images/entrance.webp";
import heroDesktop from "@/public/images/hero-desktop-v2.webp";
import heroMobile from "@/public/images/hero-mobile-v2.webp";
import space2 from "@/public/images/space-2.webp";
import space4 from "@/public/images/space-4.webp";
import space5 from "@/public/images/space-5.webp";
import space9 from "@/public/images/space-9.webp";
import type { Localized } from "./content";

export const assets = {
  favicon: "/images/favicon.webp",
  googleMark: "/images/google-g.webp",
  logo: "/images/hoshikuzu-logo-white.webp",
  lockup: "/images/hoshikuzu-lockup-white.webp",
  embers: "/images/hoshikuzu-embers.webp",
  entrance: entrance.src,
  heroDesktop: heroDesktop.src,
  heroMobile: heroMobile.src,
  review: "/images/review-section.webp",
  promotion: "/images/hoshikuzu-raspadinha-promo.webp",
  socialPreview: "/images/hoshikuzu-social-white.webp",
};

type VenuePhoto = { src: string; position: string; alt: Localized; desktopOnly?: boolean };

const booths = {
  pt: "Bancos corridos em terracota junto às mesas com grelhadores",
  en: "Terracotta booths beside tables with built-in grills",
};
const goldDetails = {
  pt: "Pormenor da divisória dourada sob a luz quente",
  en: "Detail of the gold partition under warm lighting",
};
const aisle = {
  pt: "Corredor da sala junto aos bancos em terracota",
  en: "Dining room aisle alongside the terracotta booths",
};
const roundLights = {
  pt: "Luzes redondas sobre mesas pretas com grelhadores",
  en: "Round lights over black tables with built-in grills",
};
export const venuePhotos: VenuePhoto[] = [
  { src: "/images/space-1.webp", position: "50% 69%", alt: booths },
  {
    src: space2.src,
    position: "50% 50%",
    alt: { pt: "Logótipo iluminado na parede junto a plantas e figuras decorativas", en: "Illuminated wall logo beside plants and decorative figures" },
    desktopOnly: true,
  },
  {
    src: "/images/space-3.webp",
    position: "50% 67%",
    alt: { pt: "Mesa preparada entre dois bancos em terracota", en: "A set table between two terracotta booths" },
  },
  {
    src: space4.src,
    position: "50% 54%",
    alt: { pt: "Mesa posta com grelhador entre bancos cor de laranja", en: "Set table with a built-in grill between orange booths" },
  },
  { src: space5.src, position: "50% 62%", alt: booths },
  { src: "/images/space-6.webp", position: "50% 56%", alt: roundLights },
  { src: "/images/space-7.webp", position: "50% 45%", alt: goldDetails },
  { src: "/images/space-8.webp", position: "50% 70%", alt: aisle },
  {
    src: space9.src,
    position: "50% 45%",
    alt: { pt: "Balcão da caixa com torneiras de cerveja", en: "Checkout counter with beer taps" },
  },
];

type FoodPhoto = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
};

function foodPhoto(name: string, width: number, height: number, alt: Localized): FoodPhoto {
  return { src: `/images/food/${name}.webp`, width, height, alt };
}

export const marbledSteak = foodPhoto("marbled-steak", 1447, 1087, {
  pt: "Bife marmoreado",
  en: "Marbled steak",
});

export const menuRows: FoodPhoto[][] = [
  [
    marbledSteak,
    foodPhoto("seasoned-meat-slices", 1447, 1087, {
      pt: "Fatias de carne temperada",
      en: "Seasoned meat slices",
    }),
    foodPhoto("pork-slices", 1536, 1024, {
      pt: "Fatias de carne de porco",
      en: "Pork slices",
    }),
    foodPhoto("beef-slices", 1536, 1024, {
      pt: "Fatias de carne de vaca numa travessa preta",
      en: "Beef slices on a black tray",
    }),
    foodPhoto("sesame-meat-slices", 1536, 1024, {
      pt: "Fatias de carne com sementes de sésamo",
      en: "Meat slices topped with sesame seeds",
    }),
    foodPhoto("scallops", 1536, 1024, {
      pt: "Duas vieiras",
      en: "Two scallops",
    }),
    foodPhoto("langoustine-on-ice", 1447, 1087, {
      pt: "Lagostim sobre gelo",
      en: "Langoustine on ice",
    }),
  ],
  [
    foodPhoto("salmon-sushi-plate", 1447, 1087, {
      pt: "Sushi de salmão num prato",
      en: "Salmon sushi on a plate",
    }),
    foodPhoto("five-piece-sushi", 1536, 1024, {
      pt: "Cinco peças de sushi",
      en: "Five pieces of sushi",
    }),
    foodPhoto("sashimi-with-lime", 1447, 1087, {
      pt: "Sashimi com guarnição de lima",
      en: "Sashimi with a lime garnish",
    }),
    foodPhoto("sushi-rolls-with-flower", 1447, 1087, {
      pt: "Rolos de sushi com uma flor comestível",
      en: "Sushi rolls with an edible flower",
    }),
    foodPhoto("salmon-with-roe", 1536, 1024, {
      pt: "Salmão com ovas",
      en: "Salmon with roe",
    }),
    foodPhoto("DSCF7707", 6864, 5152, {
      pt: "Sashimi de salmão sobre gelo com pepino e flores",
      en: "Salmon sashimi on ice with cucumber and flowers",
    }),
    foodPhoto("orange-rice-cakes", 1447, 1087, {
      pt: "Bolinhos de arroz com molho alaranjado",
      en: "Rice cakes in an orange sauce",
    }),
    foodPhoto("yellow-shumai", 1447, 1087, {
      pt: "Shumai amarelos",
      en: "Yellow shumai dumplings",
    }),
    foodPhoto("pistachio-dessert", 1536, 1024, {
      pt: "Sobremesa branca com molho de pistácio",
      en: "White dessert with pistachio sauce",
    }),
  ],
];

export const sectionEmbers = {
  arc: { src: "/images/hoshikuzu-embers-right-arc.webp", width: 2172, height: 275, sizes: "(max-width: 40rem) 111vw, (min-width: 67rem) 67rem, 100vw" },
  drift: { src: "/images/hoshikuzu-embers-edge-drift.webp", width: 2172, height: 160, sizes: "(min-width: 96rem) 96rem, 100vw" },
  clusters: { src: "/images/hoshikuzu-embers-corner-clusters.webp", width: 2172, height: 207, sizes: "(min-width: 90rem) 90rem, 100vw" },
};
