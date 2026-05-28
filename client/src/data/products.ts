import elohimTshirtImage from "@assets/T-SHIRT_1751199294666.png";
import elohimCapImage from "@assets/CAP_1751199294666.png";
import elohimBottleImage from "@assets/BOTLLE_1751199294664.png";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "ELOHIM T-Shirt",
    price: 24.99,
    originalPrice: 29.99,
    image: elohimTshirtImage,
    rating: 4.8,
    reviews: 156,
    description: "Premium cotton t-shirt featuring Elohim the Lion",
  },
  {
    id: 2,
    name: "ELOHIM Baseball Cap",
    price: 19.99,
    originalPrice: 24.99,
    image: elohimCapImage,
    rating: 4.9,
    reviews: 89,
    description: "Adjustable cap with embroidered Elohim logo",
  },
  {
    id: 3,
    name: "ELOHIM Water Bottle",
    price: 16.99,
    originalPrice: 21.99,
    image: elohimBottleImage,
    rating: 4.6,
    reviews: 94,
    description: "Stainless steel bottle with inspirational verses",
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export const FREE_SHIPPING_THRESHOLD = 50;

export function getShippingCost(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 5.99;
}
