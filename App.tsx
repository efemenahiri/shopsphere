
import React, { useState, useMemo } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import Footer from './components/Footer';
import PersonalShopper from './components/PersonalShopper';
import AuthModal from './components/AuthModal';
import { Product, Category, CartItem } from './types';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);
  const [showOnlyFeatured, setShowOnlyFeatured] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === Category.ALL || p.category === selectedCategory;
      const matchesFeatured = showOnlyFeatured ? p.featured === true : true;
      return matchesSearch && matchesCategory && matchesFeatured;
    });
  }, [searchQuery, selectedCategory, showOnlyFeatured]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleSignIn = (name: string, email: string) => {
    setUser({ name, email });
    setIsAuthModalOpen(false);
  };

  const handleSignOut = () => {
    setUser(null);
  };

  const handleScrollToProducts = (featuredOnly = false) => {
    setShowOnlyFeatured(featuredOnly);
    if (!featuredOnly) setSelectedCategory(Category.ALL);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative overflow-x-hidden" id="home">
        <Navbar 
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          wishlistCount={wishlist.length}
          user={user}
          onCartClick={() => setIsCartOpen(true)}
          onWishlistClick={() => setIsWishlistOpen(true)}
          onSignInClick={() => setIsAuthModalOpen(true)}
          onSignOutClick={handleSignOut}
          onSearch={setSearchQuery}
        />

        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={
              <>
                <Hero onShopNow={() => handleScrollToProducts(false)} />
                <div id="products" className="container mx-auto px-4 py-12 scroll-mt-20">
                  <ProductGrid 
                    products={filteredProducts}
                    selectedCategory={selectedCategory}
                    onCategoryChange={(cat) => {
                      setSelectedCategory(cat);
                      setShowOnlyFeatured(false);
                    }}
                    onAddToCart={addToCart}
                    onToggleWishlist={toggleWishlist}
                    wishlist={wishlist}
                    isShowingFeatured={showOnlyFeatured}
                    onClearFeatured={() => setShowOnlyFeatured(false)}
                  />
                </div>
              </>
            } />
          </Routes>
        </main>

        <Footer onAction={handleScrollToProducts} />

        <CartDrawer 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cart}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
        />

        <WishlistDrawer 
          isOpen={isWishlistOpen}
          onClose={() => setIsWishlistOpen(false)}
          items={PRODUCTS.filter(p => wishlist.includes(p.id))}
          onAddToCart={addToCart}
          onRemove={toggleWishlist}
        />

        <AuthModal 
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onSignIn={handleSignIn}
        />

        <PersonalShopper />
      </div>
    </Router>
  );
};

export default App;
