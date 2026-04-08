import "server-only";

import { readdirSync } from "node:fs";
import path from "node:path";
import { contactDetails } from "@/data/contact";

type CatalogFilterOption = {
  label: string;
  count: number;
};

type CatalogFilterSection = {
  title: string;
  options: CatalogFilterOption[];
};

type CatalogPopularFilter = {
  label: string;
  image: string;
};

type CatalogContentSection = {
  title: string;
  paragraphs: string[];
};

type ProductTemplate = {
  title: string;
  brand: string;
  style: string;
  popularFilter: string;
  material: string;
  seating: string;
};

type ProductGroup = {
  files: string[];
  template: ProductTemplate;
};

export type CatalogCategory = {
  slug: string;
  title: string;
  breadcrumbLabel: string;
  singular: string;
  intro: string;
  leadBadge: string;
  heroImage: string;
  popularFilters: CatalogPopularFilter[];
  filterSections: CatalogFilterSection[];
  contentSections: CatalogContentSection[];
};

export type CatalogListingItem = {
  slug: string;
  title: string;
  category: string;
  description: string;
  price: string;
  brand: string;
  style: string;
  popularFilter: string;
  material: string;
  seating: string;
  leadTime: string;
  inStock: boolean;
  images: string[];
  primaryImage: string;
  href: string;
  inquiryUrl: string;
  detailSections: CatalogContentSection[];
};

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

const productTemplates: Record<string, ProductTemplate[]> = {
  banken: [
    { title: "Bank Monza", brand: "Rudisa Living", style: "Landelijk", popularFilter: "Moderne banken", material: "Stof", seating: "3-zits" },
    { title: "Hoekbank Livorno", brand: "Easy Sofa", style: "Hotel chique", popularFilter: "Hoekbanken", material: "Velours", seating: "Hoekbank" },
    { title: "Slaapbank Torino", brand: "Urban Ease", style: "Modern", popularFilter: "Elementenbanken", material: "Stof", seating: "Slaapbank" },
    { title: "Bank Sienna", brand: "Rudisa Studio", style: "Japandi", popularFilter: "Loungebanken", material: "Boucle", seating: "2,5-zits" },
    { title: "Hoekbank Verona", brand: "Casa Forma", style: "Modern", popularFilter: "Hoekbanken", material: "Stof", seating: "Hoekbank" },
    { title: "Bank Ravello", brand: "Linea Casa", style: "Scandinavisch", popularFilter: "Moderne banken", material: "Textiel", seating: "3-zits" },
    { title: "Loveseat Amalfi", brand: "Rudisa Collection", style: "Hotel chique", popularFilter: "Loveseat", material: "Chenille", seating: "Loveseat" },
    { title: "Bank Belluno", brand: "Easy Sofa", style: "Landelijk Modern", popularFilter: "Loungebanken", material: "Ribstof", seating: "3-zits" },
    { title: "Hoekbank Modena", brand: "Sevn", style: "Industrieel", popularFilter: "Hoekbanken", material: "Microleder", seating: "Hoekbank" },
    { title: "Bank Celano", brand: "Het Anker Style", style: "Modern", popularFilter: "Moderne banken", material: "Stof", seating: "2-zits" },
  ],
  eettafels: [
    { title: "Eettafel Fano", brand: "Rudisa Living", style: "Landelijk", popularFilter: "Ovale tafels", material: "Mangohout", seating: "6 personen" },
    { title: "Eettafel Siena", brand: "Casa Forma", style: "Modern", popularFilter: "Ronde tafels", material: "Eikenfineer", seating: "4 personen" },
    { title: "Eettafel Verona", brand: "Linea Casa", style: "Hotel chique", popularFilter: "Rechthoekige tafels", material: "Keramiek", seating: "6 personen" },
    { title: "Eettafel Nola", brand: "Urban Ease", style: "Japandi", popularFilter: "Organische tafels", material: "Massief hout", seating: "4 personen" },
    { title: "Tafel Alba", brand: "Rudisa Studio", style: "Scandinavisch", popularFilter: "Ronde tafels", material: "Hout", seating: "4 personen" },
  ],
  stoelen: [
    { title: "Stoel Luma", brand: "Rudisa Collection", style: "Modern", popularFilter: "Eetkamerstoelen", material: "Stof", seating: "Set van 2" },
    { title: "Stoel Vento", brand: "Casa Forma", style: "Hotel chique", popularFilter: "Armstoelen", material: "Velours", seating: "Set van 2" },
    { title: "Stoel Mero", brand: "Linea Casa", style: "Japandi", popularFilter: "Fauteuils", material: "Boucle", seating: "Los model" },
  ],
  kasten: [
    { title: "Kast Orta", brand: "Rudisa Living", style: "Landelijk", popularFilter: "Dressoirs", material: "Mangohout", seating: "Breed model" },
    { title: "Kast Tivoli", brand: "Casa Forma", style: "Modern", popularFilter: "Tv-meubels", material: "Hout", seating: "Laag model" },
    { title: "Kast Bari", brand: "Linea Casa", style: "Hotel chique", popularFilter: "Buffetkasten", material: "Fineer", seating: "Opbergkast" },
    { title: "Dressoir Matera", brand: "Urban Ease", style: "Industrieel", popularFilter: "Dressoirs", material: "Metaal & hout", seating: "Breed model" },
    { title: "Tv-meubel Pisa", brand: "Rudisa Studio", style: "Scandinavisch", popularFilter: "Tv-meubels", material: "Hout", seating: "Laag model" },
  ],
  verlichting: [
    { title: "Hanglamp Solis", brand: "Rudisa Light", style: "Modern", popularFilter: "Hanglampen", material: "Metaal", seating: "3 lichtpunten" },
    { title: "Vloerlamp Liora", brand: "Casa Forma", style: "Hotel chique", popularFilter: "Vloerlampen", material: "Glas", seating: "Statement piece" },
    { title: "Lamp Niva", brand: "Linea Casa", style: "Japandi", popularFilter: "Sfeerverlichting", material: "Metaal", seating: "Compact model" },
  ],
  accessoires: [
    { title: "Accessoire Elio", brand: "Rudisa Decor", style: "Landelijk", popularFilter: "Woondecoratie", material: "Keramiek", seating: "Decoratief item" },
    { title: "Accessoire Tessa", brand: "Casa Forma", style: "Hotel chique", popularFilter: "Vazen", material: "Glas", seating: "Accentstuk" },
    { title: "Accessoire Rina", brand: "Linea Casa", style: "Modern", popularFilter: "Kussens & plaids", material: "Textiel", seating: "Decoratief item" },
    { title: "Accessoire Miro", brand: "Urban Ease", style: "Japandi", popularFilter: "Wanddecoratie", material: "Hout", seating: "Wandobject" },
  ],
  raamdecoratie: [
    { title: "Raamdecoratie Lino", brand: "Rudisa Window", style: "Modern", popularFilter: "Inbetweens", material: "Textiel", seating: "Maatwerk" },
    { title: "Raamdecoratie Nova", brand: "Casa Forma", style: "Landelijk", popularFilter: "Overgordijnen", material: "Linnenlook", seating: "Maatwerk" },
    { title: "Raamdecoratie Sera", brand: "Linea Casa", style: "Hotel chique", popularFilter: "Shutters", material: "Hout", seating: "Maatwerk" },
  ],
};

const groupedProducts: Record<string, ProductGroup[]> = {
  banken: [
    {
      files: ["banken-auto-004.jpg", "banken-auto-005.jpg", "banken-auto-006.jpg"],
      template: { title: "Slaapbank Torino", brand: "Urban Ease", style: "Modern", popularFilter: "Elementenbanken", material: "Stof", seating: "Slaapbank" },
    },
  ],
};

export const catalogCategories: CatalogCategory[] = [
  {
    slug: "banken",
    title: "Bankstellen",
    breadcrumbLabel: "Bankstellen",
    singular: "Bank",
    intro: "Ontdek bankstellen met uitstraling, comfort en slimme opstellingen voor iedere woonkamer. Van compacte 2-zitsbanken tot royale hoekbanken en lounge-opstellingen.",
    leadBadge: "Binnen 14 dagen bezorgd",
    heroImage: "/images/products/banken/bank-adrith-grijs.jpg",
    popularFilters: [
      { label: "Elementenbanken", image: "/images/categories/banken/banken-auto-004.jpg" },
      { label: "Hoekbanken", image: "/images/products/banken/bank-adrith-grijs.jpg" },
      { label: "Leren banken", image: "/images/categories/banken/banken-auto-001.jpg" },
      { label: "Loungebanken", image: "/images/categories/banken/banken-auto-010.jpg" },
      { label: "Loveseat", image: "/images/categories/banken/banken-auto-015.jpg" },
      { label: "Moderne banken", image: "/images/categories/banken/banken-auto-019.jpg" },
    ],
    filterSections: [
      { title: "Woonstijl", options: [
        { label: "Landelijk", count: 12 },
        { label: "Hotel chique", count: 9 },
        { label: "Modern", count: 14 },
        { label: "Industrieel", count: 6 },
        { label: "Japandi", count: 5 },
        { label: "Scandinavisch", count: 4 },
      ] },
      { title: "Merk", options: [
        { label: "Rudisa Living", count: 8 },
        { label: "Easy Sofa", count: 6 },
        { label: "Casa Forma", count: 5 },
        { label: "Linea Casa", count: 4 },
        { label: "Sevn", count: 3 },
      ] },
      { title: "Materiaal", options: [
        { label: "Stof", count: 11 },
        { label: "Velours", count: 3 },
        { label: "Boucle", count: 2 },
        { label: "Microleder", count: 2 },
      ] },
    ],
    contentSections: [
      {
        title: "Welk bankstel past bij jouw woonkamer?",
        paragraphs: [
          "Een goed bankstel bepaalt de sfeer van je zithoek. Kies een compacte 2,5-zitsbank als je ruimte wilt houden, of ga voor een royale hoekbank wanneer comfort en zitplaatsen voorop staan.",
          "In onze collectie vind je modellen die passen bij moderne, landelijke en hotel chique interieurs. Zo sluit je bank niet alleen aan op je ruimte, maar ook op je woonstijl.",
        ],
      },
      {
        title: "Stof, comfort en opstelling",
        paragraphs: [
          "Bij het kiezen van een bank spelen stof en zitcomfort een grote rol. Zachte stoffen geven warmte, terwijl strakkere weefsels een meer moderne uitstraling bieden.",
          "Veel modellen zijn verkrijgbaar in meerdere opstellingen. Denk aan een hoekbank, een rechte bank of een lounge-opstelling met extra zitdiepte.",
        ],
      },
      {
        title: "Zo werkt kopen bij Rudisa",
        paragraphs: [
          "Je bekijkt de collectie online en kiest een model dat bij jouw smaak past. Daarna helpen we je graag verder met stofkeuze, maatadvies en levertijd.",
          "Onze showroom en adviseurs maken het eenvoudig om online inspiratie te combineren met persoonlijk interieuradvies.",
        ],
      },
    ],
  },
  {
    slug: "eettafels",
    title: "Eettafels",
    breadcrumbLabel: "Eettafels",
    singular: "Tafel",
    intro: "Bekijk eettafels in verschillende vormen, materialen en afmetingen voor een sfeervolle eetkamer.",
    leadBadge: "Snelle levering mogelijk",
    heroImage: "/images/products/tafels/tafel-bruin-1.jpg",
    popularFilters: [
      { label: "Ronde tafels", image: "/images/products/tafels/tafel-creme.jpg" },
      { label: "Ovale tafels", image: "/images/categories/eettafels/eettafels-auto-001.jpg" },
      { label: "Organische tafels", image: "/images/categories/eettafels/eettafels-auto-010.jpg" },
      { label: "Rechthoekige tafels", image: "/images/categories/eettafels/eettafels-auto-022.jpg" },
    ],
    filterSections: [
      { title: "Vorm", options: [
        { label: "Rond", count: 6 },
        { label: "Ovaal", count: 7 },
        { label: "Rechthoekig", count: 9 },
        { label: "Organisch", count: 4 },
      ] },
      { title: "Materiaal", options: [
        { label: "Mangohout", count: 8 },
        { label: "Keramiek", count: 5 },
        { label: "Massief hout", count: 7 },
        { label: "Fineer", count: 6 },
      ] },
    ],
    contentSections: [
      { title: "De juiste tafel voor iedere maaltijd", paragraphs: ["Een eettafel is het middelpunt van je eetkamer. Kies een vorm die past bij je ruimte en gezinssituatie.", "Ronde tafels zorgen voor een intieme sfeer, terwijl ovale en rechthoekige modellen meer zitplaatsen bieden."] },
      { title: "Materialen en uitstraling", paragraphs: ["Van warm hout tot strak keramiek: het materiaal bepaalt de uitstraling van je eetruimte.", "Wij helpen je graag bij het vinden van een tafel die mooi combineert met stoelen, verlichting en woonstijl."] },
    ],
  },
  {
    slug: "stoelen",
    title: "Stoelen",
    breadcrumbLabel: "Stoelen",
    singular: "Stoel",
    intro: "Comfortabele stoelen voor eetkamer, zithoek of lounge, samengesteld voor dagelijks gebruik en uitstraling.",
    leadBadge: "Direct uit collectie leverbaar",
    heroImage: "/images/products/tuinstoelen/tuin-stoel-1.jpg",
    popularFilters: [
      { label: "Eetkamerstoelen", image: "/images/categories/stoelen/stoelen-auto-001.jpg" },
      { label: "Armstoelen", image: "/images/categories/stoelen/stoelen-auto-002.jpg" },
      { label: "Fauteuils", image: "/images/categories/stoelen/stoelen-auto-003.jpg" },
    ],
    filterSections: [
      { title: "Type", options: [
        { label: "Eetkamerstoel", count: 2 },
        { label: "Armstoel", count: 1 },
        { label: "Fauteuil", count: 1 },
      ] },
      { title: "Woonstijl", options: [
        { label: "Modern", count: 2 },
        { label: "Hotel chique", count: 1 },
        { label: "Japandi", count: 1 },
      ] },
    ],
    contentSections: [
      { title: "Stoelen die comfort en stijl combineren", paragraphs: ["Een goede stoel moet prettig zitten en tegelijkertijd passen bij de rest van je interieur.", "In onze collectie vind je modellen voor lange diners, ontspannen zithoeken en stijlvolle accenten in huis."] },
    ],
  },
  {
    slug: "kasten",
    title: "Kasten",
    breadcrumbLabel: "Kasten",
    singular: "Kast",
    intro: "Praktische opbergoplossingen en stijlvolle meubelstukken voor woonkamer, eetkamer en hal.",
    leadBadge: "Ruime keuze in opbergmeubels",
    heroImage: "/images/products/kasten/buffet-cabinet-bruin.jpg",
    popularFilters: [
      { label: "Dressoirs", image: "/images/categories/kasten/kasten-auto-001.jpg" },
      { label: "Tv-meubels", image: "/images/categories/kasten/kasten-auto-010.jpg" },
      { label: "Buffetkasten", image: "/images/categories/kasten/kasten-auto-020.jpg" },
      { label: "Opbergkasten", image: "/images/categories/kasten/kasten-auto-030.jpg" },
    ],
    filterSections: [
      { title: "Type", options: [
        { label: "Dressoir", count: 12 },
        { label: "Tv-meubel", count: 10 },
        { label: "Buffetkast", count: 7 },
        { label: "Opbergkast", count: 6 },
      ] },
      { title: "Stijl", options: [
        { label: "Landelijk", count: 9 },
        { label: "Modern", count: 12 },
        { label: "Industrieel", count: 7 },
        { label: "Scandinavisch", count: 7 },
      ] },
    ],
    contentSections: [
      { title: "Kasten voor rust en sfeer", paragraphs: ["Kasten zorgen voor structuur in huis en dragen bij aan een rustige, verzorgde uitstraling.", "Kies een model dat niet alleen praktisch is, maar ook mooi aansluit bij je woonstijl en andere meubels."] },
    ],
  },
  {
    slug: "verlichting",
    title: "Verlichting",
    breadcrumbLabel: "Verlichting",
    singular: "Lamp",
    intro: "Sfeervolle verlichting voor iedere ruimte, van statement hanglampen tot subtiele accenten.",
    leadBadge: "Sfeerverlichting voor elk interieur",
    heroImage: "/images/categories/verlichting/verlichting-057.jpg",
    popularFilters: [
      { label: "Hanglampen", image: "/images/categories/verlichting/verlichting-057.jpg" },
      { label: "Vloerlampen", image: "/images/categories/verlichting/verlichting-auto-001.jpg" },
      { label: "Sfeerverlichting", image: "/images/categories/verlichting/verlichting-auto-002.jpg" },
    ],
    filterSections: [
      { title: "Type", options: [
        { label: "Hanglamp", count: 2 },
        { label: "Vloerlamp", count: 1 },
        { label: "Sfeerlamp", count: 1 },
      ] },
      { title: "Stijl", options: [
        { label: "Modern", count: 2 },
        { label: "Hotel chique", count: 1 },
        { label: "Japandi", count: 1 },
      ] },
    ],
    contentSections: [
      { title: "Verlichting maakt het interieur af", paragraphs: ["De juiste lamp doet meer dan alleen verlichten: ze bepaalt de sfeer van de ruimte.", "Combineer basisverlichting met accenten voor een warm en uitgebalanceerd interieurbeeld."] },
    ],
  },
  {
    slug: "accessoires",
    title: "Accessoires",
    breadcrumbLabel: "Accessoires",
    singular: "Accessoire",
    intro: "Decoratieve details die warmte, gelaagdheid en persoonlijkheid toevoegen aan uw interieur.",
    leadBadge: "Maak de ruimte compleet",
    heroImage: "/images/products/tapijten/carpet-1.jpg",
    popularFilters: [
      { label: "Woondecoratie", image: "/images/categories/accessoires/accessoires-auto-001.jpg" },
      { label: "Vazen", image: "/images/categories/accessoires/accessoires-auto-010.jpg" },
      { label: "Kussens & plaids", image: "/images/categories/accessoires/accessoires-auto-020.jpg" },
      { label: "Wanddecoratie", image: "/images/categories/accessoires/accessoires-auto-030.jpg" },
    ],
    filterSections: [
      { title: "Type", options: [
        { label: "Decoratie", count: 10 },
        { label: "Vazen", count: 7 },
        { label: "Textiel", count: 8 },
        { label: "Wandobjecten", count: 6 },
      ] },
      { title: "Stijl", options: [
        { label: "Landelijk", count: 8 },
        { label: "Modern", count: 9 },
        { label: "Hotel chique", count: 7 },
        { label: "Japandi", count: 7 },
      ] },
    ],
    contentSections: [
      { title: "Accessoires geven karakter", paragraphs: ["De juiste accessoires maken het verschil tussen een mooie ruimte en een interieur met persoonlijkheid.", "Werk met lagen, contrast en materialen om een ruimte warm en compleet aan te laten voelen."] },
    ],
  },
  {
    slug: "raamdecoratie",
    title: "Raamdecoratie",
    breadcrumbLabel: "Raamdecoratie",
    singular: "Raamdecoratie",
    intro: "Maatwerk oplossingen voor licht, privacy en sfeer, afgestemd op uw ruimte en woonstijl.",
    leadBadge: "Advies en maatwerk",
    heroImage: "/images/hero/hero.jpg",
    popularFilters: [
      { label: "Inbetweens", image: "/images/hero/hero.jpg" },
      { label: "Overgordijnen", image: "/images/hero/hero.jpg" },
      { label: "Shutters", image: "/images/hero/hero.jpg" },
    ],
    filterSections: [
      { title: "Type", options: [
        { label: "Inbetweens", count: 4 },
        { label: "Overgordijnen", count: 5 },
        { label: "Shutters", count: 3 },
      ] },
      { title: "Toepassing", options: [
        { label: "Woonkamer", count: 6 },
        { label: "Slaapkamer", count: 4 },
        { label: "Projectinrichting", count: 2 },
      ] },
    ],
    contentSections: [
      { title: "Raamdecoratie op maat", paragraphs: ["Raamdecoratie bepaalt de lichtinval en sfeer van uw interieur.", "Wij helpen u met een oplossing die mooi oogt én praktisch werkt in dagelijks gebruik."] },
    ],
  },
];

function buildInquiryUrl(productTitle: string, categoryTitle: string) {
  const message = `Hallo, ik wil graag meer informatie over ${productTitle} uit ${categoryTitle}.`;
  return `${contactDetails.whatsappHref}?text=${encodeURIComponent(message)}`;
}

function formatPrice(amount: number) {
  return `Vanaf ${new Intl.NumberFormat("nl-NL").format(amount)},-`;
}

function getPriceRange(slug: string) {
  switch (slug) {
    case "banken":
      return { min: 1495, step: 175 };
    case "eettafels":
      return { min: 895, step: 120 };
    case "stoelen":
      return { min: 199, step: 35 };
    case "kasten":
      return { min: 995, step: 140 };
    case "verlichting":
      return { min: 129, step: 45 };
    case "accessoires":
      return { min: 69, step: 25 };
    case "raamdecoratie":
      return { min: 349, step: 110 };
    default:
      return { min: 199, step: 50 };
  }
}

function createPrice(slug: string, index: number) {
  const { min, step } = getPriceRange(slug);
  const amount = min + (((index * 3) + slug.length) % 15) * step;
  return formatPrice(amount);
}

function createLeadTime(index: number, inStock: boolean) {
  if (inStock) {
    return index % 2 === 0 ? "Binnen 14 dagen bezorgd" : "Direct uit voorraad leverbaar";
  }
  return index % 2 === 0 ? "8-10 weken levertijd" : "6-8 weken levertijd";
}

function createDetailSections(product: CatalogListingItem): CatalogContentSection[] {
  return [
    {
      title: `Alles over ${product.title}`,
      paragraphs: [
        `${product.title} is een ${product.seating.toLowerCase()} met een ${product.style.toLowerCase()} uitstraling en een afwerking in ${product.material.toLowerCase()}. Dit model is geselecteerd voor klanten die comfort en uitstraling willen combineren in een dagelijks interieur.`,
        `Door de rustige vormgeving en de uitgebalanceerde proporties laat ${product.title} zich eenvoudig combineren met andere meubels uit de collectie van ${product.brand}.`,
      ],
    },
    {
      title: "Bezorging en service",
      paragraphs: [
        `Voor dit model geldt momenteel: ${product.leadTime.toLowerCase()}. Onze adviseurs helpen je graag met aanvullende informatie over opstelling, stoffering en beschikbaarheid.`,
        `Wil je het meubel eerst in het echt ervaren? Neem contact met ons op of bezoek de showroom voor persoonlijk advies en begeleiding.`,
      ],
    },
    {
      title: "Garantie en zekerheid",
      paragraphs: [
        "Bij Rudisa staan kwaliteit en service voorop. We begeleiden je van oriëntatie tot levering, zodat je met vertrouwen een keuze kunt maken.",
        "Heb je vragen over uitvoering, onderhoud of combinatiemogelijkheden? Dan helpen we je graag persoonlijk verder.",
      ],
    },
  ];
}

function readCategoryImages(slug: string) {
  const categoryDir = path.join(process.cwd(), "public", "images", "categories", slug);

  try {
    return readdirSync(categoryDir)
      .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
      .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

function getCategoryBySlugInternal(slug: string) {
  return catalogCategories.find((category) => category.slug === slug);
}

function createProductFromTemplate(
  category: CatalogCategory,
  template: ProductTemplate,
  files: string[],
  index: number,
): CatalogListingItem {
  const images = files.map((file) => `/images/categories/${category.slug}/${file}`);
  const product: CatalogListingItem = {
    slug: `${category.slug}-${template.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${index + 1}`,
    title: template.title,
    category: category.breadcrumbLabel,
    description: `${template.title} combineert ${template.style.toLowerCase()} vormgeving met ${template.material.toLowerCase()} voor een uitgebalanceerde uitstraling in huis.`,
    price: createPrice(category.slug, index),
    brand: template.brand,
    style: template.style,
    popularFilter: template.popularFilter,
    material: template.material,
    seating: template.seating,
    leadTime: createLeadTime(index, index % 3 !== 0),
    inStock: index % 3 !== 0,
    images,
    primaryImage: images[0],
    href: "",
    inquiryUrl: buildInquiryUrl(template.title, category.breadcrumbLabel),
    detailSections: [],
  };

  product.href = `/collectie/${category.slug}/${product.slug}`;
  product.detailSections = createDetailSections(product);

  return product;
}

function getProductsForCategory(slug: string) {
  const category = getCategoryBySlugInternal(slug);

  if (!category) {
    return null;
  }

  const files = readCategoryImages(slug);
  const templates = productTemplates[slug] ?? [];
  const consumed = new Set<string>();
  const products: CatalogListingItem[] = [];

  for (const [groupIndex, group] of (groupedProducts[slug] ?? []).entries()) {
    const existingFiles = group.files.filter((file) => files.includes(file));

    if (!existingFiles.length) {
      continue;
    }

    for (const file of existingFiles) {
      consumed.add(file);
    }

    products.push(createProductFromTemplate(category, group.template, existingFiles, groupIndex));
  }

  const remainingFiles = files.filter((file) => !consumed.has(file));

  remainingFiles.forEach((file, index) => {
    const template = templates[index % templates.length] ?? {
      title: `${category.singular} ${index + 1}`,
      brand: "Rudisa Collection",
      style: "Modern",
      popularFilter: category.popularFilters[0]?.label ?? category.breadcrumbLabel,
      material: "Stof",
      seating: category.singular,
    };

    const uniqueTemplate = {
      ...template,
      title: templates.length > 0 ? `${template.title} ${Math.floor(index / templates.length) + 1}` : template.title,
    };

    products.push(createProductFromTemplate(category, uniqueTemplate, [file], products.length + index));
  });

  return products;
}

export function getAllCategorySlugs() {
  return catalogCategories.map((category) => category.slug);
}

export function getCategoryBySlug(slug: string) {
  return getCategoryBySlugInternal(slug);
}

export function getCategoryListings(slug: string) {
  const category = getCategoryBySlugInternal(slug);
  const products = getProductsForCategory(slug);

  if (!category || !products) {
    return null;
  }

  return {
    category,
    products,
  };
}

export function getProductByCategoryAndSlug(categorySlug: string, productSlug: string) {
  const listing = getCategoryListings(categorySlug);

  if (!listing) {
    return null;
  }

  return listing.products.find((product) => product.slug === productSlug) ?? null;
}