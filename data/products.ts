
import { Category, Product } from '../types';

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SHOE_SIZES = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"];

export const products: Product[] = [
  // Men's
  {
    id: "m1",
    name: "Classic Cotton T-Shirt",
    description: "Breathable 100% cotton classic fit T-shirt for everyday comfort.",
    price: 7500,
    category: Category.MENS,
    subCategory: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES,
    isFeatured: true
  },
  {
    id: "m2",
    name: "Slim Fit Indigo Jeans",
    description: "Durable denim with a touch of stretch for a modern silhouette.",
    price: 22000,
    category: Category.MENS,
    subCategory: "Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    sizes: ["30", "32", "34", "36", "38"],
    isNewArrival: true
  },
  {
    id: "m3",
    name: "Premium Business Suit",
    description: "Expertly tailored two-piece suit for formal and office occasions.",
    price: 85000,
    category: Category.MENS,
    subCategory: "Suits",
    image: "https://www.istockphoto.com/photo/businessman-fixing-cufflinks-his-suit-gm533716912-94556613?utm_source=unsplash&utm_medium=affiliate&utm_campaign=srp_photos_bottom&utm_content=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2FPremium-Business-Suit&utm_term=Premium+Business+Suit%3A%3A%3A%3Abca05fca-1d0b-41ee-bd8f-0194343df4c3",
    sizes: ["48", "50", "52", "54", "56"]
  },
  // Women's
  {
    id: "w1",
    name: "Elegant Evening Gown",
    description: "Stunning long dress perfect for weddings and formal gala events.",
    price: 45000,
    category: Category.WOMENS,
    subCategory: "Long dresses",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES,
    isFeatured: true
  },
  {
    id: "w2",
    name: "Floral Summer Dress",
    description: "Lightweight and vibrant dress for casual outdoor gatherings.",
    price: 25000,
    category: Category.WOMENS,
    subCategory: "Dresses",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES,
    isNewArrival: true
  },
  {
    id: "w3",
    name: "Executive Blazer Set",
    description: "Sharp office wear designed for the professional modern woman.",
    price: 55000,
    category: Category.WOMENS,
    subCategory: "Office wear",
    image: "https://images.unsplash.com/photo-1548624149-f7b3164061ee?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES
  },
  // Kids
  {
    id: "k1",
    name: "Superhero Graphic Tee",
    description: "Fun and comfortable T-shirt for active boys.",
    price: 8000,
    category: Category.KIDS,
    subCategory: "Boys' clothing",
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"]
  },
  {
    id: "k2",
    name: "Princess Tulle Dress",
    description: "Sparkling party dress for special little occasions.",
    price: 18000,
    category: Category.KIDS,
    subCategory: "Girls' clothing",
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"]
  },
  // Sleepwear
  {
    id: "s1",
    name: "Silk Pajama Set",
    description: "Luxury silk sleepwear for ultimate night-time comfort.",
    price: 16000,
    category: Category.SLEEPWEAR,
    subCategory: "Women",
    image: "https://images.unsplash.com/photo-1610363242091-6331904e2808?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES
  },
  {
    id: "s2",
    name: "Cotton Checkered PJs",
    description: "Classic checkered pattern pajamas for men.",
    price: 12000,
    category: Category.SLEEPWEAR,
    subCategory: "Men",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES
  },
  // Sportswear
  {
    id: "sp1",
    name: "Performance Tracksuit",
    description: "Sweat-wicking fabric designed for high-intensity training.",
    price: 32000,
    category: Category.SPORTSWEAR,
    subCategory: "Tracksuits",
    image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES,
    isFeatured: true
  },
  {
    id: "sp2",
    name: "Athletic Mesh Shorts",
    description: "Breathable and flexible shorts for gym and running.",
    price: 12000,
    category: Category.SPORTSWEAR,
    subCategory: "Shorts",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80",
    sizes: CLOTHING_SIZES
  },
  // Shoes
  {
    id: "sh1",
    name: "Leather Oxford Shoes",
    description: "Premium leather formal shoes for men.",
    price: 45000,
    category: Category.SHOES,
    subCategory: "Men's shoes",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
    sizes: SHOE_SIZES
  },
  {
    id: "sh2",
    name: "Pro Runner Sneakers",
    description: "High-performance sports shoes with cushioned soles.",
    price: 55000,
    category: Category.SHOES,
    subCategory: "Sports shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    sizes: SHOE_SIZES,
    isNewArrival: true
  },
  {
    id: "sh3",
    name: "Casual Canvas Sneakers",
    description: "Everyday sneakers for a relaxed and stylish look.",
    price: 25000,
    category: Category.SHOES,
    subCategory: "Kids' shoes",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    sizes: ["28", "29", "30", "31", "32", "33", "34", "35"]
  },
  {
    id: "sh4",
    name: "Elegance Stilettos",
    description: "Sophisticated high heels for evening wear.",
    price: 38000,
    category: Category.SHOES,
    subCategory: "Women's shoes",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    sizes: ["36", "37", "38", "39", "40", "41"]
  }
];
