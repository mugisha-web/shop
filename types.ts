
export enum Category {
  MENS = "Men's Clothing",
  WOMENS = "Women's Clothing",
  KIDS = "Kids' Clothing",
  SLEEPWEAR = "Sleepwear",
  SPORTSWEAR = "Sportswear",
  SHOES = "Shoes"
}

export type SubCategory = 
  | "T-Shirts" | "Shirts" | "Suits" | "Jeans" | "Jackets"
  | "Dresses" | "Long dresses" | "Office wear" | "Casual wear"
  | "Boys' clothing" | "Girls' clothing"
  | "Men" | "Women" | "Kids"
  | "Tracksuits" | "Sports T-shirts" | "Shorts"
  | "Men's shoes" | "Women's shoes" | "Kids' shoes" | "Sports shoes";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  subCategory: SubCategory;
  image: string;
  sizes: string[];
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface FilterState {
  searchQuery: string;
  category: Category | 'All';
  minPrice: number;
  maxPrice: number;
}
