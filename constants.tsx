
import { Product, Category } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Lumix Z-Series Headphones',
    price: 299.99,
    category: Category.ELECTRONICS,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    description: 'Next-generation noise cancellation with spatial audio integration.',
    rating: 4.8,
    reviews: 124,
    featured: true
  },
  {
    id: '2',
    name: 'Minimalist Slate Watch',
    price: 189.00,
    category: Category.ACCESSORIES,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    description: 'A timeless piece with a premium leather strap and sapphire crystal.',
    rating: 4.9,
    reviews: 89
  },
  {
    id: '3',
    name: 'Eco-Fiber Lounge Chair',
    price: 549.00,
    category: Category.HOME,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800',
    description: 'Sustainably sourced materials met with ergonomic brilliance.',
    rating: 4.7,
    reviews: 56,
    featured: true
  },
  {
    id: '4',
    name: 'Merino Wool Overshirt',
    price: 125.00,
    category: Category.FASHION,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
    description: 'Perfectly balanced warmth for year-round versatility.',
    rating: 4.6,
    reviews: 210
  },
  {
    id: '5',
    name: 'Ultra-HD Smart Projector',
    price: 899.00,
    category: Category.ELECTRONICS,
    image: 'https://copilot.microsoft.com/th/id/BCO.9670d298-94f6-4232-b820-2beecbc5a012.png',
    description: 'Cinema-quality visuals in the palm of your hand.',
    rating: 4.5,
    reviews: 42
  },
  {
    id: '6',
    name: 'Brushed Gold Desk Lamp',
    price: 79.99,
    category: Category.HOME,
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800',
    description: 'Modern lighting for the focused professional.',
    rating: 4.8,
    reviews: 156
  },
  {
    id: '7',
    name: 'Suede Weekender Bag',
    price: 220.00,
    category: Category.ACCESSORIES,
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-stitched premium suede for your short getaways.',
    rating: 4.9,
    reviews: 73
  },
  {
    id: '8',
    name: 'Performance Runner Pro',
    price: 160.00,
    category: Category.FASHION,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    description: 'Engineered for speed, designed for the streets.',
    rating: 4.7,
    reviews: 312
  }
];
