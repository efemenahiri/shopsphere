
export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  featured?: boolean;
}

export enum Category {
  ELECTRONICS = 'Electronics',
  FASHION = 'Fashion',
  HOME = 'Home & Living',
  ACCESSORIES = 'Accessories',
  ALL = 'All'
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserState {
  cart: CartItem[];
  wishlist: string[]; // IDs of products
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  searchQuery: string;
  selectedCategory: Category;
}
