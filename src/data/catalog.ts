export type ProductItem = {
  slug: string;
  title: string;
  category: string;
  description: string;
  price: string;
  size?: string;
  model?: string;
  colors?: string[];
  images: string[];
};

export const categoryCards = [
  {
    title: "Banken",
    image: "/images/products/banken/bank-adrith-grijs.jpg",
    href: "/collectie/banken",
  },
  {
    title: "Eettafels",
    image: "/images/products/tafels/tafel-bruin-1.jpg",
    href: "/collectie/eettafels",
  },
  {
    title: "Stoelen",
    image: "/images/products/tuinstoelen/tuin-stoel-1.jpg",
    href: "/collectie/stoelen",
  },
  {
    title: "Kasten",
    image: "/images/products/kasten/buffet-cabinet-bruin.jpg",
    href: "/collectie/kasten",
  },
  {
    title: "Raamdecoratie",
    image: "/images/hero/hero.jpg",
    href: "/collectie/raamdecoratie",
  },
  // {
  //   title: "Verlichting",
  //   image: "/images/hero/hero.jpg",
  //   href: "/collectie/verlichting",
  // },
  {
    title: "Accessoires",
    image: "/images/products/tapijten/carpet-1.jpg",
    href: "/collectie/accessoires",
  },
];

export const featuredProducts: ProductItem[] = [
  {
    slug: "tuin-stoel",
    title: "Tuinstoel",
    category: "Stoelen",
    description:
      "Twee beelden van hetzelfde product. Ideaal om de vorm en afwerking vanuit meerdere hoeken te tonen.",
    price: "Prijs op aanvraag",
    images: [
      "/images/products/tuinstoelen/tuin-stoel-1.jpg",
      "/images/products/tuinstoelen/tuin-stoel-2.jpg",
    ],
  },
  {
    slug: "carpet-collectie",
    title: "Carpet collectie",
    category: "Accessoires",
    description:
      "Meerdere beelden van dezelfde carpet-lijn, bedoeld als slider zodat klanten direct variaties en detailshots zien.",
    price: "Prijs op aanvraag",
    images: [
      "/images/products/tapijten/carpet-1.jpg",
      "/images/products/tapijten/carpet-2.jpg",
      "/images/products/tapijten/carpet-3.jpg",
      "/images/products/tapijten/carpet-4.jpg",
      "/images/products/tapijten/carpet-5.jpg",
    ],
  },
  {
    slug: "desk-136",
    title: "Desk 136",
    category: "Desks",
    description:
      "This desk blends natural textures with a contemporary look, creating a workspace that feels both professional and personal. Perfect for remote work, study sessions, or creative projects.",
    price: "USD 135,- ex. BTW",
    size: "W136 x L136 x H75 x D60 cm",
    images: ["/images/products/desks/desk-1.jpg"],
  },
  {
    slug: "desk-120",
    title: "Desk 120 met 2 drawers",
    category: "Desks",
    description:
      "This desk blends natural textures with a contemporary look, creating a workspace that feels both professional and personal. Perfect for remote work, study sessions, or creative projects.",
    price: "USD 115,-",
    size: "W120 x D45 x H75 cm",
    images: ["/images/products/desks/desk-2.jpg"],
  },
  {
    slug: "tafel-rustic-bruin",
    title: "Tafel Rustic bruin",
    category: "Tafels",
    description:
      "Compacte salontafel in Rustic afwerking, passend in warme en tijdloze interieurs.",
    price: "75,- excl. BTW",
    size: "110 x 54 x 45 cm",
    colors: ["Rustic"],
    images: [
      "/images/products/tafels/tafel-bruin-1.jpg",
      "/images/products/tafels/tafel-bruin-2.jpg",
    ],
  },
  {
    slug: "tafel-rustic-creme",
    title: "Tafel creme",
    category: "Tafels",
    description:
      "Rustic/almond uitvoering met zachte uitstraling en dezelfde praktische maat voor dagelijks gebruik.",
    price: "75,- excl. BTW",
    size: "100 x 90 x 45 cm",
    colors: ["Rustic", "Almond"],
    images: ["/images/products/tafels/tafel-creme.jpg"],
  },
  {
    slug: "tv-meubel-rustic",
    title: "TV-meubel",
    category: "TV-meubels",
    description:
      "Zelfde model in meerdere kleuren. Toon deze als kleurvarianten onder hetzelfde product.",
    price: "USD 115,- excl. BTW",
    size: "175 x 54 x 35 cm",
    colors: ["Wit", "Zwart", "Rustic"],
    images: [
      "/images/products/tv-meubels/tv-meubel-rustic.jpg",
      "/images/products/tv-meubels/tv-meubel-wit.jpg",
      "/images/products/tv-meubels/tv-meubel-zwart.jpg",
    ],
  },
  {
    slug: "tv-meubel-4kasten",
    title: "TV-meubel 4 kasten model",
    category: "TV-meubels",
    description:
      "Compact model met vier kastdelen, geschikt voor kleinere woonkamers of slaapkamers.",
    price: "USD 90,- excl. BTW",
    size: "123 x 47 x 32 cm",
    colors: ["Off-White"],
    model: "4 kasten model",
    images: ["/images/products/tv-meubels/tv-meubel-4kasten-off-white.jpg"],
  },
  {
    slug: "sectional-sofa-adrith",
    title: "Sectional Sofa Set Adrith",
    category: "Banken",
    description:
      "Royale hoekbank voor een comfortabele zithoek. Verkrijgbaar in de kleuren grijs en bruin.",
    price: "USD 750,- excl. BTW",
    colors: ["Grijs", "Bruin"],
    images: [
      "/images/products/banken/bank-adrith-grijs.jpg",
      "/images/products/banken/bank-adrith-bruin.jpg",
    ],
  },
];
