
import React from 'react';
import ProductCard from './ProductCard';
import { Product, Category } from '../types';

interface ProductGridProps {
  products: Product[];
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
  isShowingFeatured?: boolean;
  onClearFeatured?: () => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ 
  products, 
  selectedCategory, 
  onCategoryChange, 
  onAddToCart, 
  onToggleWishlist,
  wishlist,
  isShowingFeatured,
  onClearFeatured
}) => {
  const categories = Object.values(Category);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-3xl font-bold text-slate-900">Our Collection</h2>
            {isShowingFeatured && (
              <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full shadow-lg shadow-indigo-100 animate-in zoom-in">
                Best Sellers
              </span>
            )}
          </div>
          <p className="text-slate-500 font-medium">Discover handpicked items for your lifestyle.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 ${
                selectedCategory === cat && !isShowingFeatured
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
          {isShowingFeatured && (
            <button
              onClick={onClearFeatured}
              className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-slate-200 transition-colors"
            >
              Clear Filter
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="py-24 text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900">No products found</h3>
          <p className="text-slate-500 font-medium">Try adjusting your search or filters.</p>
          <button 
            onClick={onClearFeatured}
            className="mt-6 text-indigo-600 font-bold hover:underline"
          >
            Show all products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.includes(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
