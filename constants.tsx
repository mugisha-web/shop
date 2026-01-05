
import { Category } from './types';

export const WHATSAPP_NUMBER = "250783103275";

export const CATEGORIES_WITH_SUBS = [
  {
    name: Category.MENS,
    subs: ["T-Shirts", "Shirts", "Suits", "Jeans", "Jackets"]
  },
  {
    name: Category.WOMENS,
    subs: ["Dresses", "Long dresses", "Office wear", "Casual wear"]
  },
  {
    name: Category.KIDS,
    subs: ["Boys' clothing", "Girls' clothing"]
  },
  {
    name: Category.SLEEPWEAR,
    subs: ["Men", "Women", "Kids"]
  },
  {
    name: Category.SPORTSWEAR,
    subs: ["Tracksuits", "Sports T-shirts", "Shorts"]
  },
  {
    name: Category.SHOES,
    subs: ["Men's shoes", "Women's shoes", "Kids' shoes", "Sports shoes"]
  }
];

export const TRUST_BADGES = [
  { title: "High Quality", desc: "Premium materials only", icon: "✨" },
  { title: "Fast Delivery", desc: "Local & International", icon: "🚀" },
  { title: "Affordable", desc: "Best prices in Rwanda", icon: "💰" },
  { title: "Secure Order", desc: "Via WhatsApp Directly", icon: "🔒" }
];
