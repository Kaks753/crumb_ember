import type { Product, ProductCategory, BakeryInfo, Testimonial, Value, BusinessHours, SocialLink } from "@/types";
import { BASE_PATH } from "@/lib/constants";

function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

export const bakeryInfo: BakeryInfo = {
  name: "Crumb & Ember",
  tagline: "Bread worth waking up for.",
  description: "Slow-fermented loaves, laminated pastry and honey-glazed cakes — mixed by hand, baked over embers, gone by noon.",
  address: {
    street: "12 Mill Lane",
    city: "Old Town",
    state: "",
    zip: "",
    country: "TZ",
  },
  phone: "+255 740 383 245",
  email: "hello@crumbember.com",
  hours: [
    { day: "Monday", open: "", close: "", closed: true },
    { day: "Tuesday", open: "07:00", close: "18:00", closed: false },
    { day: "Wednesday", open: "07:00", close: "18:00", closed: false },
    { day: "Thursday", open: "07:00", close: "18:00", closed: false },
    { day: "Friday", open: "07:00", close: "18:00", closed: false },
    { day: "Saturday", open: "08:00", close: "17:00", closed: false },
    { day: "Sunday", open: "08:00", close: "14:00", closed: false },
  ],
  social: [
    { platform: "instagram", url: "https://instagram.com/crumbember" },
    { platform: "facebook", url: "https://facebook.com/crumbember" },
    { platform: "twitter", url: "https://twitter.com/crumbember" },
  ],
};

export const products: Product[] = [
  {
    id: "ember-sourdough",
    slug: "ember-sourdough",
    name: "Ember Sourdough",
    description: "Our signature loaf. Naturally leavened for 48 hours using a century-old starter, stone-milled heritage wheat, and a pinch of sea salt. Baked in our wood-fired oven until the crust turns deep mahogany and sings when tapped. The open, pearlescent crumb carries a gentle tang that lingers beautifully.",
    shortDescription: "Naturally leavened · 48h ferment · Heritage wheat",
    price: 9.00,
    category: "breads",
    image: asset("/assets/img/sourdough.webp"),
    thumbnails: [asset("/assets/img/sourdough.webp")],
    tags: ["signature", "vegan", "no-added-sugar"],
    featured: true,
    available: true,
    allergens: ["wheat"],
    nutritionalInfo: { calories: 220, protein: 8, carbs: 42, fat: 1.5, fiber: 3, sugar: 1 },
  },
  {
    id: "fresh-baguette",
    slug: "fresh-baguette",
    name: "Fresh Baguette",
    description: "Classic French baguette with a shatteringly thin crust and an airy, cream-colored crumb. Made with T65 flour, a long poolish fermentation, and baked on the hearth for that authentic blistered exterior. Best eaten the same day — warmed with cultured butter.",
    shortDescription: "Classic French · Poolish ferment · Hearth baked",
    price: 6.50,
    category: "breads",
    image: asset("/assets/img/baguettes.webp"),
    thumbnails: [asset("/assets/img/baguettes.webp")],
    tags: ["vegan", "daily"],
    featured: true,
    available: true,
    allergens: ["wheat"],
    nutritionalInfo: { calories: 180, protein: 6, carbs: 36, fat: 1, fiber: 2, sugar: 1 },
  },
  {
    id: "croissant-au-beurre",
    slug: "croissant-au-beurre",
    name: "Croissant au Beurre",
    description: "Three days of lamination. Cultured European butter (84% butterfat) folded through again and again, creating hundreds of paper-thin layers that shatter at first bite, then melt into pure richness. Finished with a whisper of sea salt.",
    shortDescription: "Laminated over 3 days · 84% butterfat · Hand-rolled",
    price: 4.50,
    category: "pastries",
    image: asset("/assets/img/croissant.webp"),
    thumbnails: [asset("/assets/img/croissant.webp")],
    tags: ["signature", "vegetarian"],
    featured: true,
    available: true,
    allergens: ["wheat", "dairy"],
    nutritionalInfo: { calories: 320, protein: 6, carbs: 32, fat: 20, fiber: 1, sugar: 4 },
  },
  {
    id: "brown-butter-cookies",
    slug: "brown-butter-cookies",
    name: "Brown Butter Cookies",
    description: "Brown butter gives these cookies a deep, nutty backbone. Two discs of 70% dark chocolate per cookie, flaky sea salt on top. Crisp at the edges, fudgy in the center. Nut-free but you'd never know it.",
    shortDescription: "Brown butter · 70% dark chocolate · Nut-free",
    price: 4.00,
    category: "pastries",
    image: asset("/assets/img/cookies.webp"),
    thumbnails: [asset("/assets/img/cookies.webp")],
    tags: ["vegetarian", "nut-free"],
    featured: true,
    available: true,
    allergens: ["wheat", "dairy", "soy"],
    nutritionalInfo: { calories: 280, protein: 3, carbs: 34, fat: 16, fiber: 2, sugar: 22 },
  },
  {
    id: "cinnamon-swirl",
    slug: "cinnamon-swirl",
    name: "Cinnamon Swirl",
    description: "Enriched dough ribboned with brown butter, Ceylon cinnamon, and muscovado sugar. Baked until the swirls caramelize at the edges, then glazed with tangy cream cheese icing while still warm.",
    shortDescription: "Ceylon cinnamon · Brown butter · Cream cheese glaze",
    price: 5.50,
    category: "pastries",
    image: asset("/assets/img/cinnamon.webp"),
    thumbnails: [asset("/assets/img/cinnamon.webp")],
    tags: ["vegetarian", "warm-served"],
    featured: true,
    available: true,
    allergens: ["wheat", "dairy"],
    nutritionalInfo: { calories: 380, protein: 6, carbs: 48, fat: 18, fiber: 2, sugar: 28 },
  },
  {
    id: "midnight-chocolate-cake",
    slug: "midnight-chocolate-cake",
    name: "Midnight Chocolate Cake",
    description: "Blackout cocoa, a whisper of espresso, and whipped ganache frosting. Three layers of impossibly moist crumb. Whole cakes by pre-order (48 hours notice). Serves 10–12.",
    shortDescription: "Blackout cocoa · Espresso · Whipped ganache · Pre-order",
    price: 46.00,
    category: "cakes",
    image: asset("/assets/img/cake.webp"),
    thumbnails: [asset("/assets/img/cake.webp"), asset("/assets/img/birthday.webp")],
    tags: ["celebration", "pre-order", "vegetarian"],
    featured: true,
    available: true,
    allergens: ["wheat", "dairy", "eggs", "soy"],
    nutritionalInfo: { calories: 450, protein: 6, carbs: 52, fat: 26, fiber: 3, sugar: 38 },
  },
  {
    id: "bakers-choice-box",
    slug: "bakers-choice-box",
    name: "Baker's Choice Box",
    description: "Five of our best-loved items, chosen fresh each morning. Perfect for gifting or treating yourself to a little bit of everything. Contents vary daily based on what's singing from the oven.",
    shortDescription: "Baker's choice · 5 items · Daily surprise",
    price: 24.00,
    category: "specials",
    image: asset("/assets/img/display.webp"),
    thumbnails: [asset("/assets/img/display.webp")],
    tags: ["gift", "variety", "daily"],
    featured: true,
    available: true,
    allergens: ["wheat", "dairy", "eggs", "soy", "nuts"],
    nutritionalInfo: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0 },
  },
  {
    id: "classic-glaze-donut",
    slug: "classic-glaze-donut",
    name: "Classic Glaze Donut",
    description: "Yeast-raised dough, fruit-sweetened glaze, warmed to order. Light as air with a delicate chew. The glaze cracks perfectly on first bite.",
    shortDescription: "Yeast-raised · Fruit-sweetened glaze · Warmed to order",
    price: 3.50,
    category: "pastries",
    image: asset("/assets/img/donut.webp"),
    thumbnails: [asset("/assets/img/donut.webp")],
    tags: ["vegetarian", "warm-served", "daily"],
    featured: false,
    available: true,
    allergens: ["wheat", "dairy", "eggs"],
    nutritionalInfo: { calories: 240, protein: 4, carbs: 32, fat: 12, fiber: 1, sugar: 18 },
  },
  {
    id: "strawberry-scone",
    slug: "strawberry-scone",
    name: "Strawberry Scone",
    description: "Tender, buttery scone studded with freeze-dried strawberries and white chocolate chips. A touch of lemon zest brightens each bite. Clotted cream and house-made jam on the side.",
    shortDescription: "Freeze-dried strawberries · White chocolate · Lemon zest",
    price: 4.50,
    category: "pastries",
    image: asset("/assets/img/strawberry.webp"),
    thumbnails: [asset("/assets/img/strawberry.webp")],
    tags: ["vegetarian", "seasonal"],
    featured: false,
    available: true,
    allergens: ["wheat", "dairy", "eggs"],
    nutritionalInfo: { calories: 340, protein: 5, carbs: 42, fat: 18, fiber: 2, sugar: 20 },
  },
  {
    id: "country-loaf",
    slug: "country-loaf",
    name: "Country Loaf",
    description: "A rustic blend of whole wheat, rye, and white flour with a 24-hour autolyse. Deep, complex flavor with notes of toasted nuts and malt. Thick crust, moist crumb. Excellent for sandwiches or toasted with avocado.",
    shortDescription: "Whole wheat & rye · 24h autolyse · Nutty flavor",
    price: 8.50,
    category: "breads",
    image: asset("/assets/img/baguettes.webp"),
    thumbnails: [asset("/assets/img/baguettes.webp")],
    tags: ["vegan", "whole-grain"],
    featured: false,
    available: true,
    allergens: ["wheat", "rye"],
    nutritionalInfo: { calories: 200, protein: 7, carbs: 38, fat: 2, fiber: 5, sugar: 2 },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "The sourdough ruined every other loaf for me — in the best possible way.",
    author: "Dana R., regular since day one",
    date: "2024-01-15",
    rating: 5,
  },
  {
    id: "2",
    quote: "They baked our wedding cake. Guests are still talking about it two years later.",
    author: "Marcus & Elif T.",
    date: "2023-06-20",
    rating: 5,
  },
  {
    id: "3",
    quote: "Order at 8 PM, collect warm at 7 AM. It's the best part of my morning.",
    author: "Jonah T., pre-order devotee",
    date: "2024-03-10",
    rating: 5,
  },
];

export const values: Value[] = [
  {
    id: "1",
    icon: "fire",
    title: "Fired at 450°",
    description: "A brick hearth gives every loaf its blistered, caramel crust.",
  },
  {
    id: "2",
    icon: "wheat",
    title: "Stone-milled flour",
    description: "Milled weekly from regional grain. Never bleached, never rushed.",
  },
  {
    id: "3",
    icon: "clock",
    title: "48-hour ferment",
    description: "Cold-proofed slowly for depth you can taste in every crumb.",
  },
  {
    id: "4",
    icon: "leaf",
    title: "Nothing wasted",
    description: "Day-old loaves go to the neighborhood kitchen, not the bin.",
  },
];

export const categories: { id: ProductCategory; name: string; description: string }[] = [
  { id: "breads", name: "Breads", description: "Slow-fermented, hearth-baked loaves" },
  { id: "pastries", name: "Pastries", description: "Laminated, enriched, and morning treats" },
  { id: "cakes", name: "Cakes", description: "Celebration cakes by pre-order" },
  { id: "specials", name: "Specials", description: "Rotating seasonal and baker's choice" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category && p.available);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured && p.available);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category && p.available)
    .slice(0, limit);
}