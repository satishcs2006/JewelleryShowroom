import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  {
    name: 'Rings',
    image: 'https://picsum.photos/seed/diamond-ring-1/800/1000',
    description: 'Symbols of eternal commitment and refined elegance.'
  },
  {
    name: 'Necklaces',
    image: 'https://picsum.photos/seed/gold-necklace-1/800/1000',
    description: 'Exquisite pieces that grace the neckline with brilliance.'
  },
  {
    name: 'Earrings',
    image: 'https://picsum.photos/seed/diamond-earrings-1/800/1000',
    description: 'Radiant accents that frame the face with light.'
  },
  {
    name: 'Bracelets',
    image: 'https://picsum.photos/seed/gold-bracelet-1/800/1000',
    description: 'Graceful adornments for the wrist, crafted to perfection.'
  },
  {
    name: 'Watches',
    image: 'https://picsum.photos/seed/luxury-watch-1/800/1000',
    description: 'Timeless precision meets horological artistry.'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Celestial Diamond Ring',
    category: 'Rings',
    price: 4500,
    image: 'https://picsum.photos/seed/ring-1/600/800',
    description: 'A 2-carat brilliant-cut diamond set in 18k white gold, inspired by the night sky.',
    material: '18k White Gold, Diamond',
    isFeatured: true
  },
  {
    id: '2',
    name: 'Eternal Rose Gold Band',
    category: 'Rings',
    price: 1200,
    image: 'https://picsum.photos/seed/ring-2/600/800',
    description: 'A minimalist band in warm rose gold, perfect for everyday elegance.',
    material: '18k Rose Gold'
  },
  {
    id: '3',
    name: 'Majestic Emerald Pendant',
    category: 'Necklaces',
    price: 8900,
    image: 'https://picsum.photos/seed/necklace-1/600/800',
    description: 'A deep green Zambian emerald surrounded by a halo of micro-diamonds.',
    material: 'Platinum, Emerald, Diamond',
    isFeatured: true
  },
  {
    id: '4',
    name: 'Sapphire Drop Earrings',
    category: 'Earrings',
    price: 3200,
    image: 'https://picsum.photos/seed/earrings-1/600/800',
    description: 'Deep blue sapphires that catch the light with every movement.',
    material: '18k Yellow Gold, Sapphire'
  },
  {
    id: '5',
    name: 'Golden Link Bracelet',
    category: 'Bracelets',
    price: 2800,
    image: 'https://picsum.photos/seed/bracelet-1/600/800',
    description: 'Hand-crafted links in solid 18k gold, a statement of luxury.',
    material: '18k Yellow Gold'
  },
  {
    id: '6',
    name: 'Lunar Chronograph',
    category: 'Watches',
    price: 12500,
    image: 'https://picsum.photos/seed/watch-1/600/800',
    description: 'A masterpiece of Swiss engineering with a moon-phase complication.',
    material: 'Stainless Steel, Sapphire Crystal',
    isFeatured: true
  },
  {
    id: '7',
    name: 'Pearl Symphony Necklace',
    category: 'Necklaces',
    price: 5600,
    image: 'https://picsum.photos/seed/necklace-2/600/800',
    description: 'A double strand of lustrous Akoya pearls with a diamond clasp.',
    material: 'Akoya Pearls, 18k White Gold, Diamond'
  },
  {
    id: '8',
    name: 'Diamond Studs',
    category: 'Earrings',
    price: 1800,
    image: 'https://picsum.photos/seed/earrings-2/600/800',
    description: 'Classic 1-carat total weight diamond studs in a four-prong setting.',
    material: 'Platinum, Diamond'
  }
];
