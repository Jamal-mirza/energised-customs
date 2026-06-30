import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import TopSellers from './components/TopSellers';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import { products } from './data/products';
import { Truck, ShieldCheck, RefreshCw, Sparkles } from 'lucide-react';

export default function App() {
  // States
  const [cart, setCart] = useState([]);
  const [activeVehicle, setActiveVehicle] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Cart operations
  const handleAddToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Open cart drawer for feedback
    setCartOpen(true);
  };

  const handleUpdateQty = (productId, qty) => {
    setCart(prev => 
      prev.map(item => 
        item.id === productId 
          ? { ...item, quantity: Math.max(1, qty) } 
          : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Vehicle operations
  const handleVehicleSelect = (vehicle) => {
    setActiveVehicle(vehicle);
    // Scroll to catalog automatically once a vehicle is selected to show matching parts
    setTimeout(() => {
      const catalogSection = document.getElementById('catalog');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 500);
  };

  const handleClearVehicle = () => {
    setActiveVehicle(null);
  };

  // Search trigger
  const handleSearchChange = (query) => {
    setSearchTerm(query);
    // If the user starts typing, scroll to catalog to show results
    if (query.length > 1) {
      const catalogSection = document.getElementById('catalog');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleOpenPlateSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate cart count
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Header */}
      <Header 
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        activeVehicle={activeVehicle}
        onClearVehicle={handleClearVehicle}
      />

      <main className="main-content">
        {/* Hero Section containing Plate Search */}
        <Hero 
          activeVehicle={activeVehicle}
          onVehicleSelect={handleVehicleSelect}
          onClearVehicle={handleClearVehicle}
        />

        {/* USP Bar */}
        <section className="usp-bar">
          <div className="container">
            <div className="usp-grid">
              
              <div className="usp-item">
                <div className="usp-icon-wrapper">
                  <Truck size={20} />
                </div>
                <div className="usp-info">
                  <h4>FREE UK Delivery</h4>
                  <p>On all orders over £40</p>
                </div>
              </div>

              <div className="usp-item">
                <div className="usp-icon-wrapper">
                  <ShieldCheck size={20} />
                </div>
                <div className="usp-info">
                  <h4>OEM Certified</h4>
                  <p>Meets or exceeds standards</p>
                </div>
              </div>

              <div className="usp-item">
                <div className="usp-icon-wrapper">
                  <RefreshCw size={20} />
                </div>
                <div className="usp-info">
                  <h4>Easy 30-Day Returns</h4>
                  <p>No-hassle money back</p>
                </div>
              </div>

              <div className="usp-item">
                <div className="usp-icon-wrapper">
                  <Sparkles size={20} />
                </div>
                <div className="usp-info">
                  <h4>Family Run Business</h4>
                  <p>Expert support & service</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <ProductCatalog 
          products={products}
          activeVehicle={activeVehicle}
          onProductClick={setSelectedProduct}
          onAddToCart={handleAddToCart}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
        />

        {/* Customer Reviews Section */}
        <ReviewsSection />

        {/* Top Selling Components Section */}
        <TopSellers 
          products={products}
          onProductClick={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Product Detail Modal Overlay */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          activeVehicle={activeVehicle}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onOpenPlateSearch={handleOpenPlateSearch}
        />
      )}

      {/* Sliding Shopping Cart Drawer */}
      <CartDrawer 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
