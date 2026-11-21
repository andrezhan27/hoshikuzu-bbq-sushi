import type { Localized } from "./content";

export const assets = {
  goldLogo: "/images/hoshikuzu-logo-gold.png",
  lockup: "/images/hoshikuzu-lockup.png",
  wideFlame: "/images/hoshikuzu-wide-flame.webp",
  sweepingFlame: "/images/hoshikuzu-sweeping-flame.webp",
  entrance: "/images/entrance.webp",
  hero: "/images/space-1.webp",
  review: "/images/review-section.webp",
  promotion: "/images/space-3.webp",
  socialPreview: "/images/hoshikuzu-social.jpg",
};

type VenuePhoto = { src: string; position: string; alt: Localized };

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
const sushiPlate = {
  pt: "Três peças de sushi num prato claro sobre uma mesa preta",
  en: "Three pieces of sushi on a light plate over a black table",
};

export const venuePhotos: VenuePhoto[] = [
  { src: "/images/space-1.webp", position: "50% 69%", alt: booths },
  { src: "/images/space-2.webp", position: "50% 68%", alt: sushiPlate },
  {
    src: "/images/space-3.webp",
    position: "50% 67%",
    alt: { pt: "Mesa preparada entre dois bancos em terracota", en: "A set table between two terracotta booths" },
  },
  { src: "/images/space-4.webp", position: "50% 54%", alt: goldDetails },
  { src: "/images/space-5.webp", position: "50% 62%", alt: aisle },
  { src: "/images/space-6.webp", position: "50% 56%", alt: roundLights },
  { src: "/images/space-7.webp", position: "50% 45%", alt: goldDetails },
  { src: "/images/space-8.webp", position: "50% 70%", alt: aisle },
  { src: "/images/space-9.webp", position: "50% 66%", alt: roundLights },
];

type FoodPhoto = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  source?: string;
  position?: string;
};

function stockPhoto(name: string, source: string, alt: Localized): FoodPhoto {
  return { src: `/images/food/${name}.webp`, width: 1200, height: 840, alt, source: `https://unsplash.com/photos/${source}` };
}

export const foodPhotos = {
  barbecue: stockPhoto("barbecue", "KcJamIfKjEs", {
    pt: "Carne a grelhar numa mesa de churrasco coreano",
    en: "Meat cooking on a Korean barbecue table",
  }),
  barbecueTable: stockPhoto("barbecue-table", "ylhF5x9otGQ", {
    pt: "Grelhador coreano com carne e taças de acompanhamentos",
    en: "Korean grill with meat and bowls of side dishes",
  }),
  tabletopGrill: stockPhoto("tabletop-grill", "MEabs6wa-oY", {
    pt: "Carne a grelhar de perto, com fumo a subir",
    en: "Close-up of meat grilling with smoke rising",
  }),
  grillTongs: stockPhoto("grill-tongs", "GBi9ZdmipYg", {
    pt: "Pinça a segurar carne sobre as chamas do grelhador",
    en: "Tongs holding meat over flames on a grill",
  }),
  nigiri: stockPhoto("nigiri", "KSAOpM7ECi4", {
    pt: "Nigiri servido num prato escuro",
    en: "Nigiri served on a dark plate",
  }),
  salmonSushi: stockPhoto("salmon-sushi", "43KGfYCj_9I", {
    pt: "Seleção de sushi de salmão e rolos numa travessa",
    en: "Salmon sushi and rolls arranged on a tray",
  }),
  sushiChopsticks: stockPhoto("sushi-chopsticks", "WdodX3Giv2w", {
    pt: "Nigiri de salmão seguro por pauzinhos",
    en: "Salmon nigiri held with chopsticks",
  }),
  sushiPlatters: stockPhoto("sushi-platters", "Avi5cKHSLw8", {
    pt: "Travessas com diferentes variedades de sushi",
    en: "Platters with assorted sushi",
  }),
  houseSushi: {
    src: venuePhotos[1].src,
    width: 1536,
    height: 2048,
    alt: sushiPlate,
    position: "50% 70%",
  },
} satisfies Record<string, FoodPhoto>;

export const menuRows: FoodPhoto[][] = [
  [foodPhotos.grillTongs, foodPhotos.barbecueTable, foodPhotos.tabletopGrill, foodPhotos.barbecue],
  [foodPhotos.nigiri, foodPhotos.houseSushi, foodPhotos.salmonSushi, foodPhotos.sushiPlatters, foodPhotos.sushiChopsticks],
];
