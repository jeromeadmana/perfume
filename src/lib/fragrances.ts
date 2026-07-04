export type Note = string;

export type Fragrance = {
  slug: string;
  name: string;
  /** Short evocative subtitle */
  concept: string;
  family: string;
  perfumer: string;
  year: number;
  gender: "Feminine" | "Masculine" | "Unisex";
  intensity: number; // 1..5 sillage/projection
  longevity: number; // 1..5
  /** ml in a sample vial */
  sampleMl: number;
  samplePrice: number;
  bottleMl: number;
  bottlePrice: number;
  description: string;
  notes: {
    top: Note[];
    heart: Note[];
    base: Note[];
  };
  /** Two colors that key the accord orb visual */
  accord: [string, string];
  /** Shadow tint for the orb */
  accordShadow: string;
};

export const fragrances: Fragrance[] = [
  {
    slug: "vesper-oud",
    name: "Vesper Oud",
    concept: "Smoke at the hour the light leaves",
    family: "Woody · Oud",
    perfumer: "Amélie Rousset",
    year: 2023,
    gender: "Unisex",
    intensity: 5,
    longevity: 5,
    sampleMl: 2,
    samplePrice: 9,
    bottleMl: 50,
    bottlePrice: 210,
    description:
      "An unhurried oud built on scorched cedar and a thread of saffron. It opens dry and resinous, then softens into leather and a whisper of rose that lingers long after the room has emptied.",
    notes: {
      top: ["Saffron", "Pink Pepper", "Bergamot"],
      heart: ["Bulgarian Rose", "Cedar", "Papyrus"],
      base: ["Agarwood", "Leather", "Ambergris"],
    },
    accord: ["#7a4a2c", "#3c2113"],
    accordShadow: "rgba(30,14,6,0.5)",
  },
  {
    slug: "sel-de-mer",
    name: "Sel de Mer",
    concept: "The cold clean edge of open water",
    family: "Aromatic · Marine",
    perfumer: "Ivo Marchetti",
    year: 2022,
    gender: "Unisex",
    intensity: 3,
    longevity: 3,
    sampleMl: 2,
    samplePrice: 8,
    bottleMl: 50,
    bottlePrice: 165,
    description:
      "Sea salt and driftwood over a mineral base. A restrained composition that reads like wet stone warmed by afternoon sun — bracing at first, quietly saline as it settles.",
    notes: {
      top: ["Sea Salt", "Bergamot", "Green Mandarin"],
      heart: ["Seaweed Absolute", "Rosemary", "Clary Sage"],
      base: ["Driftwood", "Ambergris", "White Musk"],
    },
    accord: ["#8fb3b0", "#3f6d72"],
    accordShadow: "rgba(20,50,55,0.45)",
  },
  {
    slug: "fig-noir",
    name: "Fig Noir",
    concept: "A green orchard after dark",
    family: "Green · Fruity",
    perfumer: "Amélie Rousset",
    year: 2021,
    gender: "Feminine",
    intensity: 3,
    longevity: 4,
    sampleMl: 2,
    samplePrice: 8,
    bottleMl: 50,
    bottlePrice: 155,
    description:
      "The whole fig tree — leaf, milk and bark. Bitter-green at the top, creamy and shaded in the heart, grounded by a coconut-wood base that keeps it from ever turning sweet.",
    notes: {
      top: ["Fig Leaf", "Green Almond", "Blackcurrant"],
      heart: ["Fig Milk", "Iris", "Violet Leaf"],
      base: ["Coconut Wood", "Cedar", "Tonka"],
    },
    accord: ["#7c8a4e", "#3f4a24"],
    accordShadow: "rgba(30,40,15,0.45)",
  },
  {
    slug: "encens-blanc",
    name: "Encens Blanc",
    concept: "Cold incense in a stone nave",
    family: "Incense · Resinous",
    perfumer: "Sun-Ho Park",
    year: 2024,
    gender: "Unisex",
    intensity: 4,
    longevity: 4,
    sampleMl: 2,
    samplePrice: 9,
    bottleMl: 50,
    bottlePrice: 190,
    description:
      "Frankincense rendered luminous rather than smoky. Cold pink pepper and elemi give way to a pale, airy resin — the smell of high ceilings, candle wax and quiet.",
    notes: {
      top: ["Elemi", "Pink Pepper", "Coriander"],
      heart: ["Frankincense", "Orris", "Nutmeg"],
      base: ["White Amber", "Benzoin", "Sandalwood"],
    },
    accord: ["#d8cdb6", "#9a8a68"],
    accordShadow: "rgba(70,58,35,0.4)",
  },
  {
    slug: "cuir-de-safran",
    name: "Cuir de Safran",
    concept: "Warm leather, spice-market gold",
    family: "Leather · Spicy",
    perfumer: "Ivo Marchetti",
    year: 2020,
    gender: "Masculine",
    intensity: 5,
    longevity: 5,
    sampleMl: 2,
    samplePrice: 9,
    bottleMl: 50,
    bottlePrice: 205,
    description:
      "A supple suede laced with saffron and dried fruit. Rich without heaviness, it wears close to the skin — a second, better-dressed version of yourself.",
    notes: {
      top: ["Saffron", "Cardamom", "Davana"],
      heart: ["Suede", "Osmanthus", "Cinnamon"],
      base: ["Styrax", "Labdanum", "Vanilla Bourbon"],
    },
    accord: ["#a9743c", "#5c3517"],
    accordShadow: "rgba(50,25,8,0.5)",
  },
  {
    slug: "neroli-brut",
    name: "Néroli Brut",
    concept: "Bitter blossom, first thing in the morning",
    family: "Floral · Citrus",
    perfumer: "Sun-Ho Park",
    year: 2023,
    gender: "Feminine",
    intensity: 2,
    longevity: 3,
    sampleMl: 2,
    samplePrice: 8,
    bottleMl: 50,
    bottlePrice: 150,
    description:
      "Neroli stripped of sweetness — green, honeyed and faintly metallic. Petitgrain sharpens the top; a soft musk keeps the whole thing breathing close to the skin.",
    notes: {
      top: ["Petitgrain", "Bitter Orange", "Lemon Leaf"],
      heart: ["Neroli", "Orange Blossom", "Honey"],
      base: ["White Musk", "Blond Woods", "Beeswax"],
    },
    accord: ["#e7c766", "#b78e2e"],
    accordShadow: "rgba(90,66,10,0.4)",
  },
];

export function getFragrance(slug: string): Fragrance | undefined {
  return fragrances.find((f) => f.slug === slug);
}

export type SampleSet = {
  slug: string;
  name: string;
  description: string;
  fragranceSlugs: string[];
  price: number;
};

export const sampleSets: SampleSet[] = [
  {
    slug: "the-discovery",
    name: "The Discovery Set",
    description:
      "All six compositions in 2ml vials. The complete house, the way it's meant to be met — one at a time, over a slow month.",
    fragranceSlugs: fragrances.map((f) => f.slug),
    price: 42,
  },
  {
    slug: "the-dark",
    name: "After Dark",
    description:
      "Three deep, resinous evening scents for the hours that matter. Oud, leather and cold incense.",
    fragranceSlugs: ["vesper-oud", "cuir-de-safran", "encens-blanc"],
    price: 24,
  },
  {
    slug: "the-light",
    name: "First Light",
    description:
      "Three bright, unhurried daytime compositions. Salt, blossom and green fig.",
    fragranceSlugs: ["sel-de-mer", "neroli-brut", "fig-noir"],
    price: 22,
  },
];
