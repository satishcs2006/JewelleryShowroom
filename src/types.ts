export interface Product {
  id: string;
  name: string;
  category: 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets' | 'Watches';
  price: number;
  image: string;
  description: string;
  material: string;
  isFeatured?: boolean;
}

export interface Category {
  name: string;
  image: string;
  description: string;
}
