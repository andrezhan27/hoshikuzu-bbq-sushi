export type Language = "pt" | "en";
export type Localized = Readonly<Record<Language, string>>;

export const locales = { pt: "pt-PT", en: "en" } satisfies Record<Language, string>;

export const restaurant = {
  id: "hoshikuzu",
  name: "Hoshikuzu",
  address: "Estrada N 249 4 4 KM 6, Abóboda, 2785-035 São Domingos de Rana",
  phone: "964 713 309",
  phoneHref: "tel:+351964713309",
  directions: "https://www.google.com/maps/place//data=!4m2!3m1!1s0xd1ecff15e68b181:0x5b29a523ea4be7c3",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.5091606191336!2d-9.337433624024982!3d38.72907677176084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ecff15e68b181%3A0x5b29a523ea4be7c3!2sHoshikuzu%20BBQ%20Sushi!5e0!3m2!1sen!2spt!4v1795284534235!5m2!1sen!2spt",
  instagram: "https://www.instagram.com/hoshikuzu_bbq_sushi/",
  tiktok: "https://www.tiktok.com/@hoshikuzu.sushi.p",
  reservationWidgetUrl: "https://reserve.intelis.pt/hoshikuzu",
  complaintsBookUrl: "https://www.livroreclamacoes.pt/Inicio/",
  poweredByUrl: "https://intelis.pt",
  menuUrl: process.env.NEXT_PUBLIC_MENU_URL?.trim() || null,
  hours: {
    monday: "12:00–23:00",
    restOfWeek: { pt: "12:00–15:00 e 18:00–23:00", en: "12:00–15:00 and 18:00–23:00" },
  },
};

export const bookingHref = restaurant.phoneHref;
export const menuHref = "/menu";

export const copy = {
  skip: { pt: "Saltar para o conteúdo", en: "Skip to content" },
  home: { pt: "Hoshikuzu, início", en: "Hoshikuzu, home" },
  navigation: { pt: "Navegação principal", en: "Main navigation" },
  footerNavigation: { pt: "Navegação do rodapé", en: "Footer navigation" },
  footerLegal: { pt: "Informações legais", en: "Legal information" },
  complaintsBook: { pt: "Livro de Reclamações", en: "Complaints Book" },
  termsAndConditions: { pt: "Termos e Condições", en: "Terms and Conditions" },
  privacyPolicy: { pt: "Política de Privacidade", en: "Privacy Policy" },
  rightsReserved: { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  poweredBy: { pt: "Desenvolvido por", en: "Powered by" },
  openNavigation: { pt: "Abrir navegação", en: "Open navigation" },
  closeNavigation: { pt: "Fechar navegação", en: "Close navigation" },
  language: { pt: "Idioma", en: "Language" },
  concept: { pt: "Conceito", en: "Concept" },
  space: { pt: "O espaço", en: "The space" },
  menu: { pt: "Menu", en: "Menu" },
  reviews: { pt: "Opiniões", en: "Reviews" },
  pricing: { pt: "Preços", en: "Pricing" },
  contact: { pt: "Contactos", en: "Contact" },
  book: { pt: "Reservar mesa", en: "Book a table" },
  viewMenu: { pt: "Ver menu", en: "View menu" },
  heroTitle: { pt: "BBQ Coreano e Sushi", en: "Korean BBQ and Sushi" },
  reservationTitle: { pt: "Reservas", en: "Reservations" },
  bookingTitle: { pt: "A sua mesa", en: "Your table" },
  bookingLocation: { pt: "na Abóboda", en: "in Abóboda" },

  conceptTitle: { pt: "Do Porto", en: "From Porto" },
  conceptTitleAccent: { pt: "à Abóboda", en: "to Abóboda" },
  conceptBody: {
    pt: "O Hoshikuzu mudou-se do Porto para a Abóboda. À mesa, o churrasco coreano faz-se no grelhador, os pratos de sushi passam de mão em mão e cada pessoa escolhe o que quer provar a seguir.",
    en: "Hoshikuzu moved from Porto to Abóboda. Korean barbecue cooks on the tabletop grill, plates of sushi make their way around, and everyone gets to choose what to try next.",
  },
  conceptImage: {
    pt: "Entrada do Hoshikuzu à noite, com o arco e o logótipo iluminados",
    en: "Hoshikuzu entrance at night with its illuminated arch and logo",
  },
  spaceTitle: { pt: "À volta da mesa", en: "Around the table" },
  spaceBody: {
    pt: "Bancos em tons de brasa, luz quente e um grelhador no centro da mesa.",
    en: "Ember-toned booths, warm lighting and a grill at the centre of the table.",
  },
  menuTitle: { pt: "Da grelha ao sushi", en: "From grill to sushi" },
  menuBody: {
    pt: "Churrasco coreano e sushi para partilhar à mesa.",
    en: "Korean barbecue and sushi to share at the table.",
  },
  bbqRow: { pt: "Fotografias de carnes e marisco", en: "Meat and shellfish photos" },
  sushiRow: { pt: "Fotografias de sushi e outros pratos", en: "Sushi and other dish photos" },

  reviewTitle: { pt: "À saída da mesa", en: "After the meal" },
  sampleRating: { pt: "5 de 5 estrelas, avaliação ilustrativa", en: "5 out of 5 stars, sample rating" },
  reviewsOnGoogle: { pt: "Ver opiniões no Google", en: "See reviews on Google" },
  reviewSample: { pt: "Opiniões ilustrativas", en: "Sample reviews" },
  reviewCarousel: { pt: "carrossel", en: "carousel" },
  reviewSlide: { pt: "opinião", en: "review" },
  previous: { pt: "Opinião anterior", en: "Previous review" },
  next: { pt: "Opinião seguinte", en: "Next review" },

  pricingTitle: { pt: "Preços por serviço", en: "Prices by service" },
  serviceColumn: { pt: "Serviço", en: "Service" },
  adultColumn: { pt: "Adultos", en: "Adults" },
  childColumn: { pt: "Crianças", en: "Children" },
  childAgeRange: { pt: "4–10 anos", en: "Ages 4–10" },
  promotionLabel: { pt: "Promoção no restaurante", en: "In-restaurant promotion" },
  promotionTitle: { pt: "Uma raspadinha grátis", en: "A free scratch card" },
  promotionTitleAccent: { pt: "na sua visita", en: "when you visit" },
  contactTitle: { pt: "Visite-nos na Abóboda", en: "Visit us in Abóboda" },
  address: { pt: "Morada", en: "Address" },
  phone: { pt: "Telefone", en: "Phone" },
  hours: { pt: "Horário", en: "Opening hours" },
  monday: { pt: "Segunda-feira", en: "Monday" },
  continuous: { pt: "Serviço contínuo", en: "Continuous service" },
  restOfWeek: { pt: "Terça-feira a domingo", en: "Tuesday to Sunday" },
  socials: { pt: "Redes sociais", en: "Social media" },
  tiktok: { pt: "TikTok", en: "TikTok" },
  instagram: { pt: "Instagram", en: "Instagram" },
} satisfies Record<string, Localized>;

export const navigation = [
  { href: "#conceito", label: copy.concept },
  { href: "#espaco", label: copy.space },
  { href: menuHref, label: copy.menu },
  { href: "#precos", label: copy.pricing },
  { href: "#contactos", label: copy.contact },
];

type PricingEntry = { label: Localized; adultPrice: Localized; childPrice: Localized; details?: Localized };

export const prices: PricingEntry[] = [
  {
    label: { pt: "Almoço de segunda a sexta", en: "Monday–Friday lunch" },
    details: { pt: "Exceto feriados", en: "Excluding public holidays" },
    adultPrice: { pt: "18,95 €", en: "€18.95" },
    childPrice: { pt: "10,95 €", en: "€10.95" },
  },
  {
    label: { pt: "Jantares, fins de semana e feriados", en: "Dinners, weekends and public holidays" },
    adultPrice: { pt: "26,95 €", en: "€26.95" },
    childPrice: { pt: "14,95 €", en: "€14.95" },
  },
];

export const pricingConditions: Localized | null = null;
export const promotionTerms: Localized | null = null;

export const reviewContent: { isSample: boolean; entries: Localized[] } = {
  isSample: true,
  entries: [
    {
      pt: "Gostámos de grelhar à mesa e ir partilhando sushi. Foi um jantar para saborear com calma.",
      en: "We loved grilling at the table and sharing sushi as we went. It was the kind of dinner you want to take your time over.",
    },
    {
      pt: "A luz quente e os bancos corridos tornam a sala acolhedora, mesmo para um jantar a dois.",
      en: "The warm lighting and booths make the room feel cosy, even for dinner for two.",
    },
    {
      pt: "Fomos em grupo e cada pessoa pôde grelhar a carne ao seu gosto. Foi a melhor parte da noite.",
      en: "We went as a group and everyone got to grill their meat just how they liked it. That was the best part of the night.",
    },
    {
      pt: "Pedimos sushi primeiro e depois passámos à grelha. Gostámos de poder fazer as duas coisas na mesma refeição.",
      en: "We started with sushi and then moved on to the grill. It was nice to have both in one meal.",
    },
    {
      pt: "O grelhador dá sempre conversa. Acabámos por provar um pouco de tudo.",
      en: "The grill got everyone talking. We ended up trying a little of everything.",
    },
    {
      pt: "Os recantos da sala são ótimos para conversar. Ficámos à mesa mais tempo do que esperávamos.",
      en: "The booths are lovely for conversation. We stayed at the table longer than we expected.",
    },
  ],
};
