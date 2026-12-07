export const CDN =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";

export function H(file: string, width: number) {
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(
    CDN + file,
  )}&w=${width}&q=85`;
}

export const BACKGROUND_FILE =
  "hf_20261112_034551_6394b127-5366-40a8-9c82-3c416f1161f1.png";

export const BACKGROUND_SRC = H(BACKGROUND_FILE, 2400);

export type LookCategory =
  | "everyday"
  | "athletic"
  | "sleep"
  | "formal"
  | "party"
  | "street";

export type PieceGroup = "tops" | "bottoms" | "full" | "shoes" | "acc";

export type OutfitPiece = {
  name: string;
  color: string;
  price: number;
};

export type Look = {
  name: string;
  category: LookCategory;
  file: string;
  stageSrc: string;
  cardSrc: string;
  pieces: Record<PieceGroup, OutfitPiece[]>;
};

const piece = (name: string, color: string, price: number): OutfitPiece => ({
  name,
  color,
  price,
});

const files = [
  "hf_20261112_034542_a6430ecf-9862-412c-8ef6-5745115bd78c.png",
  "hf_20261112_034738_73282737-acc8-41e9-a822-96c663e27b6c.png",
  "hf_20261112_034742_9a8a92fd-79ae-4163-9ffa-14ae2a68717f.png",
  "hf_20261112_034735_4e352e03-ad2b-44d1-9fcf-4b5b9454dc55.png",
  "hf_20261112_034738_aeb8ea57-6399-4f3c-b54a-4a57d0bd971e.png",
  "hf_20261112_034736_aace5c5f-8c14-4b00-83ba-744dbad2e337.png",
  "hf_20261112_034735_3d9fb69e-b4e0-49f7-a2d4-e592bd616c27.png",
  "hf_20261112_034740_3e3c5ad7-689b-46a2-8e09-c7d36a569b9c.png",
] as const;

export const LOOKS: readonly Look[] = [
  {
    name: "Denim Maxi",
    category: "everyday",
    file: files[0],
    stageSrc: H(files[0], 1000),
    cardSrc: H(files[0], 360),
    pieces: {
      tops: [piece("Ribbed crop tank", "Charcoal", 38)],
      bottoms: [piece("Washed denim maxi skirt", "Light wash", 96)],
      full: [],
      shoes: [piece("Knee-high leather boots", "Black", 210)],
      acc: [piece("Leather belt", "Black", 42), piece("Gold hoops", "14k", 64)],
    },
  },
  {
    name: "Cloud Set",
    category: "everyday",
    file: files[1],
    stageSrc: H(files[1], 1000),
    cardSrc: H(files[1], 360),
    pieces: {
      tops: [piece("Half-zip sweatshirt", "Oat", 74)],
      bottoms: [piece("Wide sweatpants", "Oat", 68)],
      full: [],
      shoes: [piece("Chunky sneakers", "White", 120)],
      acc: [piece("Gold hoops", "14k", 64)],
    },
  },
  {
    name: "Library Knit",
    category: "everyday",
    file: files[2],
    stageSrc: H(files[2], 1000),
    cardSrc: H(files[2], 360),
    pieces: {
      tops: [piece("Cable-knit cardigan", "Cream", 112), piece("Cotton tee", "White", 24)],
      bottoms: [piece("Pleated wide trousers", "Heather grey", 98)],
      full: [],
      shoes: [piece("Penny loafers", "Brown", 150)],
      acc: [],
    },
  },
  {
    name: "Lilac Run",
    category: "athletic",
    file: files[3],
    stageSrc: H(files[3], 1000),
    cardSrc: H(files[3], 360),
    pieces: {
      tops: [piece("Zip training jacket", "Lilac", 88), piece("Sports crop top", "Lilac", 44)],
      bottoms: [piece("High-rise leggings", "Lilac", 72)],
      full: [],
      shoes: [piece("Running sneakers", "White", 140)],
      acc: [],
    },
  },
  {
    name: "Satin Night",
    category: "sleep",
    file: files[4],
    stageSrc: H(files[4], 1000),
    cardSrc: H(files[4], 360),
    pieces: {
      tops: [piece("Satin pyjama shirt", "Powder blue", 66)],
      bottoms: [piece("Satin pyjama trousers", "Powder blue", 58)],
      full: [],
      shoes: [piece("Fluffy slippers", "Ivory", 34)],
      acc: [],
    },
  },
  {
    name: "Night Suit",
    category: "formal",
    file: files[5],
    stageSrc: H(files[5], 1000),
    cardSrc: H(files[5], 360),
    pieces: {
      tops: [piece("Oversized blazer", "Black", 240), piece("Silk camisole", "Ivory", 82)],
      bottoms: [piece("Straight suit trousers", "Black", 160)],
      full: [],
      shoes: [piece("Pointed heels", "Black", 190)],
      acc: [],
    },
  },
  {
    name: "Sage Slip",
    category: "party",
    file: files[6],
    stageSrc: H(files[6], 1000),
    cardSrc: H(files[6], 360),
    pieces: {
      tops: [],
      bottoms: [],
      full: [piece("Satin slip midi dress", "Sage", 180)],
      shoes: [piece("Strappy sandals", "Silver", 130)],
      acc: [piece("Fine chain necklace", "Silver", 56)],
    },
  },
  {
    name: "Bomber Cargo",
    category: "street",
    file: files[7],
    stageSrc: H(files[7], 1000),
    cardSrc: H(files[7], 360),
    pieces: {
      tops: [piece("Leather bomber", "Black", 260), piece("Crop tee", "White", 22)],
      bottoms: [piece("Parachute cargo pants", "Khaki", 94)],
      full: [],
      shoes: [piece("Platform sneakers", "Black", 150)],
      acc: [],
    },
  },
];

export type Grade = {
  name: string;
  modelFilter: string;
  tint: string;
};

export const GRADES: readonly Grade[] = [
  { name: "Daylight", modelFilter: "none", tint: "transparent" },
  {
    name: "Soft Film",
    modelFilter: "contrast(.92) saturate(.85) brightness(1.06)",
    tint: "linear-gradient(180deg, rgba(255,226,214,.35), rgba(180,200,220,.35))",
  },
  {
    name: "Cool Studio",
    modelFilter: "saturate(.9) brightness(1.06) contrast(1.04)",
    tint: "linear-gradient(180deg, rgba(150,190,255,.55), rgba(200,220,255,.3))",
  },
  {
    name: "Blue Hour",
    modelFilter: "brightness(.82) contrast(1.1) saturate(1.1)",
    tint: "linear-gradient(180deg, rgba(70,60,170,.75), rgba(150,90,170,.55))",
  },
  {
    name: "Mono",
    modelFilter: "grayscale(1) contrast(1.12) brightness(1.03)",
    tint: "transparent",
  },
  {
    name: "Golden Hour",
    modelFilter: "saturate(1.1) brightness(1.02)",
    tint: "linear-gradient(180deg, rgba(255,180,90,.6), rgba(255,140,80,.4))",
  },
];
