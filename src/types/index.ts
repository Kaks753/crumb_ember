export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  category: ProductCategory;
  image: string;
  thumbnails?: string[];
  tags: string[];
  featured: boolean;
  available: boolean;
  allergens?: string[];
  nutritionalInfo?: NutritionalInfo;
}

export type ProductCategory = "breads" | "pastries" | "cakes" | "specials";

export interface NutritionalInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  customerInfo: CustomerInfo;
  createdAt: string;
  pickupTime?: string;
  notes?: string;
}

export type OrderStatus = "pending" | "confirmed" | "preparing" | "ready" | "completed" | "cancelled";

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address?: string;
}

export interface BakeryInfo {
  name: string;
  tagline: string;
  description: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  phone: string;
  email: string;
  hours: BusinessHours[];
  social: SocialLink[];
}

export interface BusinessHours {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export interface SocialLink {
  platform: "instagram" | "facebook" | "twitter" | "tiktok";
  url: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  date: string;
  rating: number;
}

export interface Value {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface SEOData {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}