export type Lang = "en" | "pt";

export const translations = {
  en: {
    eyebrow: "Breno & Carol's guide · Rio de Janeiro",
    heroTitle: 'Where to eat<br>and drink in <em>Rio</em>',
    heroLede:
      "A running list of bars, restaurants, and late nights I've actually gone back to — curated for friends visiting the city. Search, filter by category, or jump straight to the <strong>★ starred</strong> favorites.",
    searchPlaceholder: "Search by name, neighborhood, type…",
    all: "All",
    favorites: "Favorites",
    reservation: "reservation required",
    maps: "Maps",
    empty: "Nothing here — try another search or filter.",
    sidewalkNote: "Rio is famous for hanging out in the sidewalk! Expect and enjoy this!",
    footer: "Made by hand for whoever's visiting. Double-check hours and reservations before heading out.",
    statSpots: "spots",
    statCategories: "categories",
    statNeighborhoods: "neighborhoods",
  },
  pt: {
    eyebrow: "Guia do Breno & da Carol · Rio de Janeiro",
    heroTitle: 'Onde comer<br>e beber no <em>Rio</em>',
    heroLede:
      "Uma lista viva dos bares, restaurantes e baladas pra onde eu sempre volto — feita para os amigos que vêm visitar a cidade. Busque, filtre por categoria ou vá direto aos <strong>★ favoritos</strong>.",
    searchPlaceholder: "Buscar por nome, bairro, tipo…",
    all: "Tudo",
    favorites: "Favoritos",
    reservation: "reserva necessária",
    maps: "Mapa",
    empty: "Nada por aqui — tente outra busca ou filtro.",
    sidewalkNote: "O Rio é famoso por curtir na calçada! Espere por isso e aproveite!",
    footer: "Feito à mão para quem vem visitar. Confirme horários e reservas antes de sair.",
    statSpots: "lugares",
    statCategories: "categorias",
    statNeighborhoods: "bairros",
  },
} as const;

export type Label = { en: string; pt: string };

// Display labels for each `category` value found in data-csv.csv.
export const categoryLabels: Record<string, Label> = {
  "Bares": { en: "Bars", pt: "Bares" },
  "Sambas": { en: "Samba", pt: "Sambas" },
  "Restaurantes": { en: "Restaurants", pt: "Restaurantes" },
  "Carnes": { en: "Steakhouses", pt: "Carnes" },
  "Sushi": { en: "Sushi", pt: "Sushi" },
  "Brunch": { en: "Brunch", pt: "Brunch" },
  "Boate/Balada": { en: "Nightlife", pt: "Boate/Balada" },
};

// Display labels for each `subcategory` value found in data-csv.csv.
export const subcategoryLabels: Record<string, Label> = {
  "": { en: "", pt: "" },
  "Pub crawl Botafogo": { en: "Botafogo pub crawl", pt: "Pub crawl em Botafogo" },
};

// Display labels for each `type` and `vibe` value found in data-csv.csv.
// Both columns share one tag vocabulary/lookup.
export const tagLabels: Record<string, Label> = {
  "": { en: "", pt: "" },
  "bar/cocktails": { en: "bar / cocktails", pt: "bar/coquetéis" },
  "cocktails": { en: "cocktails", pt: "coquetéis" },
  "bar": { en: "bar", pt: "bar" },
  "boteco": { en: "boteco (classic bar)", pt: "boteco" },
  "wine bar": { en: "wine bar", pt: "bar de vinhos" },
  "samba": { en: "samba", pt: "samba" },
  "restaurant": { en: "restaurant", pt: "restaurante" },
  "burger/bbq": { en: "burgers / bbq", pt: "hambúrguer/churrasco" },
  "pizza": { en: "pizza", pt: "pizza" },
  "italian": { en: "italian", pt: "italiana" },
  "chinese": { en: "chinese", pt: "chinesa" },
  "bistro": { en: "bistro", pt: "bistrô" },
  "peruvian": { en: "peruvian", pt: "peruana" },
  "steakhouse": { en: "steakhouse", pt: "churrascaria" },
  "sushi/japanese": { en: "sushi / japanese", pt: "sushi/japonesa" },
  "sushi": { en: "sushi", pt: "sushi" },
  "brunch/bakery": { en: "brunch / bakery", pt: "brunch/padaria" },
  "brunch": { en: "brunch", pt: "brunch" },
  "club": { en: "club", pt: "balada" },
  "sunset views": { en: "sunset views", pt: "pôr do sol" },
  "casual": { en: "casual", pt: "descontraído" },
  "pub crawl": { en: "pub crawl", pt: "pub crawl" },
  "live music": { en: "live music", pt: "música ao vivo" },
  "rodízio": { en: "all-you-can-eat", pt: "rodízio" },
  "techno": { en: "techno", pt: "techno" },
  "alternativa": { en: "alternative", pt: "alternativa" },
};
