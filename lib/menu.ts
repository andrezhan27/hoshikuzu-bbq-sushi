import type { Localized } from "./content";

type DishDetails = {
  photoVersion?: number;
  description?: Localized;
  dietary?: Localized;
  price?: Localized;
  isNew?: boolean;
  alt?: Localized;
};

export type MenuDish = DishDetails & { photo: number; name: Localized };

export type MenuCategory = {
  id: string;
  name: Localized;
  description?: Localized;
  dishes: MenuDish[];
};

type MenuGroup = {
  id: string;
  name: Localized;
  categories: MenuCategory[];
};

function dish(photo: number, pt: string, en: string, details?: DishDetails): MenuDish {
  return { photo, name: { pt, en }, ...details };
}

export const menuGroups: MenuGroup[] = [
  {
    id: "starters",
    name: { pt: "Entradas", en: "Starters" },
    categories: [
      {
        id: "entradas-quentes",
        name: { pt: "Entradas quentes", en: "Hot starters" },
        description: { pt: "Petiscos para partilhar enquanto a grelha aquece.", en: "Small plates to share while the grill warms up." },
        dishes: [
          dish(7485, "Tteokbokki", "Tteokbokki", {
            alt: { pt: "Bolinhos de arroz num molho vermelho brilhante, servidos numa taça escura", en: "Rice cakes in a glossy red sauce, served in a dark bowl" },
          }),
          dish(7477, "Tempura mista", "Mixed tempura"),
          dish(7527, "Camarão panado", "Breaded prawns", { photoVersion: 2 }),
          dish(7462, "Rolinhos crocantes", "Crispy rolls"),
          dish(7550, "Crepes fritos", "Fried spring rolls"),
          dish(7545, "Takoyaki", "Takoyaki"),
          dish(7542, "Panqueca crocante", "Crispy pancake"),
          dish(7456, "Pedaços dourados com molho", "Golden bites with sauce"),
          dish(7474, "Arroz salteado", "Fried rice"),
          dish(7494, "Taça de arroz com legumes", "Rice bowl with vegetables"),
        ],
      },
      {
        id: "dim-sum",
        name: { pt: "Gyoza, dim sum e bao", en: "Gyoza, dim sum and bao" },
        dishes: [
          dish(7567, "Gyoza ao vapor", "Steamed gyoza"),
          dish(7574, "Gyoza dourada", "Pan-fried gyoza"),
          dish(7565, "Siu mai", "Siu mai"),
          dish(7573, "Dim sum de massa translúcida", "Translucent dim sum dumplings"),
          dish(7557, "Pãezinhos ao vapor", "Steamed buns"),
          dish(7571, "Mantou", "Mantou"),
          dish(7661, "Bao recheado", "Filled bao bun"),
        ],
      },
      {
        id: "carpaccio",
        name: { pt: "Carpaccio e entradas frias", en: "Carpaccio and cold starters" },
        dishes: [
          dish(7530, "Carpaccio de salmão", "Salmon carpaccio"),
          dish(7535, "Carpaccio de atum", "Tuna carpaccio"),
          dish(7539, "Carpaccio de peixe branco", "White fish carpaccio"),
          dish(7553, "Salmão em molho cítrico", "Salmon in a citrus-style dressing"),
          dish(7512, "Tostas com peixe e legumes", "Crisp bites with fish and vegetables"),
          dish(7519, "Salmão braseado em fatias", "Sliced seared salmon", { photoVersion: 2 }),
        ],
      },
    ],
  },
  {
    id: "bbq",
    name: { pt: "BBQ coreano", en: "Korean BBQ" },
    categories: [
      {
        id: "carnes",
        name: { pt: "Carnes para a grelha", en: "Meats for the grill" },
        description: { pt: "Cortes e marinados para grelhar à mesa.", en: "Cuts and marinated meats to cook on your tabletop grill." },
        dishes: [
          dish(7586, "Bife marmoreado", "Marbled steak", { photoVersion: 2 }),
          dish(7580, "Bifes de vaca em fatias", "Sliced beef steaks", { photoVersion: 2 }),
          dish(7576, "Cortes de vaca marmoreados", "Marbled beef cuts", { photoVersion: 2 }),
          dish(7516, "Fatias finas de vaca", "Thinly sliced beef", { photoVersion: 2 }),
          dish(7524, "Vaca marmoreada em fatias", "Marbled beef slices", { photoVersion: 2 }),
          dish(7500, "Fatias de carne marmoreada", "Thin cuts of marbled meat", { photoVersion: 2 }),
          dish(7507, "Fatias de carne temperadas", "Seasoned meat slices", { photoVersion: 2 }),
          dish(7633, "Medalhões para a grelha", "Medallions for the grill"),
          dish(7491, "Barriga de porco em tiras grossas", "Thick-cut pork belly", { photoVersion: 2 }),
          dish(7509, "Barriga de porco marinada", "Marinated pork belly", { photoVersion: 2 }),
          dish(7663, "Bifes de porco marinados", "Marinated pork steaks"),
          dish(7636, "Fatias de carne marinada", "Marinated meat slices"),
          dish(7489, "Tiras marinadas para a grelha", "Marinated strips for the grill"),
          dish(7608, "Frango marinado", "Marinated chicken"),
        ],
      },
      {
        id: "marisco",
        name: { pt: "Marisco", en: "Shellfish" },
        dishes: [
          dish(7582, "Camarão para a grelha", "Prawns for the grill", { photoVersion: 2 }),
          dish(7532, "Vieiras na concha", "Scallops on the shell"),
          dish(7714, "Lagostim sobre gelo", "Langoustine on ice"),
        ],
      },
      {
        id: "legumes",
        name: { pt: "Legumes para a grelha", en: "Vegetables for the grill" },
        dishes: [
          dish(7664, "Cogumelos", "Mushrooms"),
          dish(7613, "Curgete em rodelas", "Sliced courgette"),
          dish(7615, "Batata-doce em rodelas", "Sliced sweet potato"),
          dish(7611, "Batata em rodelas", "Sliced potato"),
        ],
      },
    ],
  },
  {
    id: "sushi",
    name: { pt: "Sushi", en: "Sushi" },
    categories: [
      {
        id: "sashimi",
        name: { pt: "Sashimi", en: "Sashimi" },
        description: { pt: "Peixe em fatias, servido sobre gelo.", en: "Sliced fish presented on ice." },
        dishes: [
          dish(7707, "Sashimi de salmão", "Salmon sashimi", {
            alt: { pt: "Fatias de salmão sobre gelo com pepino e uma flor amarela", en: "Slices of salmon over ice with cucumber and a yellow flower" },
          }),
          dish(7704, "Sashimi de atum", "Tuna sashimi"),
          dish(7712, "Sashimi de peixe branco", "White fish sashimi"),
          dish(7713, "Sashimi em fatias finas", "Thin-cut sashimi"),
        ],
      },
      {
        id: "nigiri",
        name: { pt: "Nigiri", en: "Nigiri" },
        dishes: [
          dish(7667, "Nigiri de salmão", "Salmon nigiri"),
          dish(7671, "Nigiri de salmão com cobertura crocante", "Salmon nigiri with a crispy topping", { photoVersion: 2 }),
          dish(7672, "Nigiri de salmão braseado", "Seared salmon nigiri"),
          dish(7674, "Nigiri braseado com molho", "Seared nigiri with sauce", { photoVersion: 2 }),
          dish(7677, "Nigiri de atum", "Tuna nigiri", { photoVersion: 2 }),
          dish(7678, "Nigiri de peixe branco", "White fish nigiri", { photoVersion: 2 }),
          dish(7691, "Nigiri de camarão", "Prawn nigiri"),
          dish(7684, "Nigiri com alga e molho", "Nigiri with nori and glaze"),
          dish(7686, "Nigiri de abacate", "Avocado nigiri"),
        ],
      },
      {
        id: "gunkan",
        name: { pt: "Gunkan", en: "Gunkan" },
        dishes: [
          dish(7679, "Gunkan de salmão com ovas", "Salmon gunkan with roe"),
          dish(7680, "Gunkan de salmão com folhas verdes", "Salmon gunkan with greens"),
          dish(7681, "Gunkan de salmão com cobertura brilhante", "Salmon gunkan with a glossy topping"),
          dish(7682, "Gunkan de salmão com creme", "Salmon gunkan with a creamy topping"),
          dish(7683, "Gunkan de salmão com creme e molho", "Salmon gunkan with cream and sauce"),
          dish(7687, "Gunkan de salmão braseado", "Seared salmon gunkan"),
          dish(7689, "Gunkan de pepino", "Cucumber gunkan"),
          dish(7690, "Gunkan de salmão com cobertura vermelha", "Salmon gunkan with a red garnish"),
        ],
      },
      {
        id: "rolos",
        name: { pt: "Rolos de sushi", en: "Sushi rolls" },
        dishes: [
          dish(7617, "Rolo com cobertura crocante", "Sushi roll with a crispy topping"),
          dish(7619, "Rolo com cobertura de manga", "Mango-topped sushi roll"),
          dish(7626, "Rolo com cobertura de salmão", "Salmon-topped sushi roll"),
          dish(7630, "Rolo de sésamo com molho", "Sesame sushi roll with sauce"),
          dish(7638, "Rolo com fios crocantes", "Sushi roll with crispy threads"),
          dish(7644, "Rolo de abacate com cobertura alaranjada", "Avocado roll with an orange topping"),
          dish(7645, "Rolo com juliana crocante", "Sushi roll with crisp julienne"),
          dish(7647, "Rolo de salmão com creme", "Salmon roll with a creamy topping"),
          dish(7649, "Rolo com salmão em pedaços", "Sushi roll topped with diced salmon"),
          dish(7651, "Rolo braseado com molho", "Seared sushi roll with glaze"),
          dish(7653, "Rolo de salmão e abacate", "Salmon and avocado roll"),
          dish(7656, "Rolo com cobertura de abacate", "Avocado-topped roll"),
        ],
      },
      {
        id: "hosomaki",
        name: { pt: "Hosomaki", en: "Hosomaki" },
        dishes: [
          dish(7699, "Hosomaki de salmão", "Salmon hosomaki"),
          dish(7696, "Hosomaki de atum", "Tuna hosomaki"),
          dish(7698, "Hosomaki de pepino", "Cucumber hosomaki"),
        ],
      },
      {
        id: "sushi-crocante",
        name: { pt: "Sushi crocante", en: "Crispy sushi" },
        dishes: [
          dish(7591, "Hot roll com sésamo", "Sesame hot roll"),
          dish(7594, "Hot roll com manga", "Mango hot roll"),
          dish(7596, "Hot roll com cobertura vermelha", "Hot roll with a red topping"),
          dish(7603, "Hot roll com flocos crocantes", "Hot roll with crispy flakes"),
          dish(7605, "Hot roll de salmão", "Salmon hot roll"),
          dish(7715, "Bolinhos crocantes com cobertura alaranjada", "Crispy bites with an orange topping"),
        ],
      },
      {
        id: "tacos",
        name: { pt: "Tacos de sushi", en: "Sushi tacos" },
        dishes: [
          dish(7555, "Taco de salmão e abacate", "Salmon and avocado taco"),
          dish(7563, "Taco de atum e abacate", "Tuna and avocado taco"),
          dish(7569, "Taco com juliana crocante", "Sushi taco with crisp julienne"),
          dish(7578, "Taco com legumes e flor", "Sushi taco with vegetables and a flower"),
          dish(7585, "Taco de salmão braseado", "Seared salmon taco"),
          dish(7708, "Taco com peixe picado e flores", "Sushi taco with diced fish and flowers"),
          dish(7709, "Taco com peixe branco e creme", "White fish taco with a creamy topping"),
          dish(7711, "Taco com fatias de salmão", "Taco with sliced salmon"),
        ],
      },
    ],
  },
  {
    id: "dessert",
    name: { pt: "Sobremesas", en: "Desserts" },
    categories: [
      {
        id: "sobremesas",
        name: { pt: "Sobremesas", en: "Desserts" },
        dishes: [
          dish(7429, "Sobremesa gelada de pistácio", "Pistachio iced dessert"),
          dish(7426, "Sobremesa gelada com bolacha de chocolate", "Chocolate cookie iced dessert"),
          dish(7447, "Sobremesa gelada de manga", "Mango iced dessert"),
          dish(7480, "Sobremesa gelada de morango", "Strawberry iced dessert"),
          dish(7548, "Bolinhos de sésamo", "Sesame balls"),
        ],
      },
    ],
  },
];

export const menuCategories = menuGroups.flatMap(({ categories }) => categories);

export const menuCopy = {
  explore: { pt: "Explorar o menu", en: "Explore the menu" },
  back: { pt: "Voltar ao início", en: "Back to home" },
  home: { pt: "Início", en: "Home" },
  eyebrow: { pt: "Menu Hoshikuzu", en: "Hoshikuzu menu" },
  newDish: { pt: "Novo", en: "New" },
  allergens: { pt: "Alergénios e disponibilidade", en: "Allergens and availability" },
  allergensNote: {
    pt: "Informe a nossa equipa de qualquer alergia ou restrição alimentar antes de pedir. A disponibilidade dos pratos pode variar.",
    en: "Please tell our team about any allergies or dietary requirements before ordering. Dish availability may vary.",
  },
  document: { pt: "Consultar a ementa em documento", en: "View the menu document" },
} satisfies Record<string, Localized>;
