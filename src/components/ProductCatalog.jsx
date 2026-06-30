import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, PackageX, CheckCircle2, ChevronRight, Send, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductCatalog({ 
  products, 
  activeVehicle, 
  onProductClick, 
  onAddToCart,
  searchTerm,
  onSearchChange 
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(500);
  const [onlyCompatible, setOnlyCompatible] = useState(true);
  const [sortBy, setSortBy] = useState('popular');
  const [seoExpanded, setSeoExpanded] = useState(false);

  // Quote Form States
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quotePart, setQuotePart] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Check product compatibility
  const isProductCompatible = (product, vehicle) => {
    if (!vehicle) return true;
    return product.compatibility.some(comp => {
      return (
        comp.make.toLowerCase() === vehicle.make.toLowerCase() &&
        comp.model.toLowerCase() === vehicle.model.toLowerCase() &&
        comp.engine.toLowerCase() === vehicle.engine.toLowerCase() &&
        comp.years.includes(vehicle.year)
      );
    });
  };

  // Categories list (matching their sub-nav items)
  const categoriesList = [
    { id: 'all', name: 'All Van & Car Parts' },
    { id: 'mirrors', name: 'Mirrors & Exterior' },
    { id: 'lighting', name: 'Lighting' },
    { id: 'suspension', name: 'Suspension & Steering' },
    { id: 'brakes', name: 'Brake Components' },
    { id: 'engine', name: 'Engine & Electrics' }
  ];

  // Calculate product counts per category
  const categoryCounts = useMemo(() => {
    const counts = {};
    categoriesList.forEach(cat => {
      counts[cat.id] = products.filter(product => {
        if (cat.id !== 'all' && product.category !== cat.id) return false;
        if (activeVehicle && onlyCompatible && !isProductCompatible(product, activeVehicle)) return false;
        return true;
      }).length;
    });
    return counts;
  }, [products, activeVehicle, onlyCompatible]);

  // Dynamically get available brands
  const brands = useMemo(() => {
    const allBrands = products.map(p => p.brand);
    return [...new Set(allBrands)];
  }, [products]);

  // Handle brand selection
  const handleBrandChange = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand) 
        : [...prev, brand]
    );
  };

  // Check if we stock ANY parts for the active vehicle
  const totalCompatibleForVehicle = useMemo(() => {
    if (!activeVehicle) return products.length;
    return products.filter(product => isProductCompatible(product, activeVehicle)).length;
  }, [products, activeVehicle]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter(product => {
        // Category Filter
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }

        // Brand Filter
        if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
          return false;
        }

        // Price Filter
        if (product.price > maxPrice) {
          return false;
        }

        // Compatibility Filter
        if (activeVehicle && onlyCompatible && !isProductCompatible(product, activeVehicle)) {
          return false;
        }

        // Search Term Filter
        if (searchTerm) {
          const query = searchTerm.toLowerCase();
          const titleMatch = product.title.toLowerCase().includes(query);
          const brandMatch = product.brand.toLowerCase().includes(query);
          const oemMatch = product.oemNumber.toLowerCase().includes(query);
          const descMatch = product.description.toLowerCase().includes(query);
          if (!titleMatch && !brandMatch && !oemMatch && !descMatch) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return b.reviewsCount - a.reviewsCount;
      });
  }, [products, selectedCategory, selectedBrands, maxPrice, activeVehicle, onlyCompatible, searchTerm, sortBy]);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteName || !quoteEmail || !quotePart) return;
    setQuoteSubmitted(true);
  };

  const handleResetQuote = () => {
    setQuoteName('');
    setQuoteEmail('');
    setQuotePart('');
    setQuoteSubmitted(false);
  };

  return (
    <section className="catalog-section" id="catalog" style={{ paddingTop: '2rem' }}>
      <div className="container">
        
        {/* --- 1. HORIZONTAL CATEGORY SUB-NAVIGATION BAR (Inspired by GSF / original site) --- */}
        <nav 
          style={{ 
            display: 'flex', 
            gap: '1.5rem', 
            overflowX: 'auto', 
            padding: '0.75rem 0', 
            borderBottom: '1px solid var(--border-color)', 
            marginBottom: '2rem',
            whiteSpace: 'nowrap',
            scrollbarWidth: 'none' /* Hide scrollbar for Firefox */
          }}
        >
          {categoriesList.map(cat => {
            const isActive = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                disabled={count === 0 && cat.id !== 'all'}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: isActive 
                    ? 'var(--brand-color)' 
                    : count === 0 && cat.id !== 'all'
                      ? 'var(--text-muted)'
                      : 'var(--text-secondary)',
                  borderBottom: isActive ? '2px solid var(--brand-color)' : '2px solid transparent',
                  paddingBottom: '0.75rem',
                  transition: 'var(--transition-fast)',
                  cursor: count === 0 && cat.id !== 'all' ? 'not-allowed' : 'pointer',
                  opacity: count === 0 && cat.id !== 'all' ? 0.4 : 1
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </nav>

        {/* --- 2. SEO ACCORDION (Moved here and made collapsible to avoid blocking products) --- */}
        <div 
          style={{ 
            backgroundColor: 'var(--bg-secondary)', 
            border: '1px solid var(--border-color)', 
            borderRadius: 'var(--radius-md)', 
            padding: '1.25rem 1.5rem', 
            marginBottom: '2rem' 
          }}
        >
          <div 
            onClick={() => setSeoExpanded(!seoExpanded)}
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              cursor: 'pointer',
              userSelect: 'none'
            }}
          >
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {activeVehicle ? `${activeVehicle.make} ${activeVehicle.model} Parts Catalog` : 'Quality Car & Van Parts UK'}
            </h3>
            <button style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--brand-color)' }}>
              {seoExpanded ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  <span>Read More</span>
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>

          {seoExpanded && (
            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, animation: 'fadeIn 0.2s ease-out' }}>
              Welcome to Energized Customs, your ultimate source for high-quality van and car parts in the UK. 
              Whether you are a professional mechanic or a dedicated DIY enthusiast, our extensive catalogue offers 
              top-notch auto components, wing mirrors, suspension parts, lighting upgrades, and braking systems to meet 
              your vehicle maintenance and performance needs. Our commitment to quality and competitive pricing ensures 
              you get the best parts while our team provides expert support.
            </p>
          )}
        </div>

        {/* --- 3. CATALOG LAYOUT --- */}
        <div className="catalog-layout">
          
          {/* Sidebar Filters */}
          <aside className="sidebar-filters">
            {/* Fitment Locking Option */}
            {activeVehicle && (
              <div className="filter-group" style={{ backgroundColor: 'rgba(16, 185, 129, 0.03)', border: '1px dashed rgba(16, 185, 129, 0.2)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h3 style={{ color: 'var(--success-color)', fontSize: '0.95rem' }}>
                  <CheckCircle2 size={16} />
                  Fitment Filter
                </h3>
                <div className="filter-options" style={{ marginTop: '0.75rem' }}>
                  <label className="filter-label">
                    <input
                      type="checkbox"
                      className="filter-checkbox"
                      checked={onlyCompatible}
                      onChange={(e) => setOnlyCompatible(e.target.checked)}
                    />
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Compatible Parts Only</span>
                  </label>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', lineHeight: 1.4 }}>
                    Hiding parts that do not fit your {activeVehicle.year} {activeVehicle.make}.
                  </p>
                </div>
              </div>
            )}

            {/* Sidebar Categories (Fallback/Detailed) */}
            <div className="filter-group">
              <h3>Filter by Category</h3>
              <div className="filter-options">
                {categoriesList.map(cat => {
                  const count = categoryCounts[cat.id] || 0;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      disabled={count === 0 && cat.id !== 'all'}
                      className="filter-label"
                      style={{
                        justifyContent: 'space-between',
                        width: '100%',
                        textAlign: 'left',
                        fontWeight: selectedCategory === cat.id ? 600 : 400,
                        color: selectedCategory === cat.id 
                          ? 'var(--brand-color)' 
                          : count === 0 && cat.id !== 'all'
                            ? 'var(--text-muted)'
                            : 'var(--text-secondary)',
                        opacity: count === 0 && cat.id !== 'all' ? 0.5 : 1,
                        cursor: count === 0 && cat.id !== 'all' ? 'not-allowed' : 'pointer'
                      }}
                    >
                      <span>{cat.name}</span>
                      <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div className="filter-group">
              <h3>Max Price</h3>
              <div className="price-range-wrapper">
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="5"
                  className="price-slider"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
                <div className="price-values">
                  <span>£10</span>
                  <span style={{ color: 'var(--brand-color)', fontWeight: 'bold' }}>Up to £{maxPrice}</span>
                  <span>£500</span>
                </div>
              </div>
            </div>

            {/* Brands Filter */}
            <div className="filter-group">
              <h3>Brand</h3>
              <div className="filter-options">
                {brands.map(brand => (
                  <label key={brand} className="filter-label">
                    <input
                      type="checkbox"
                      className="filter-checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandChange(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Catalog View */}
          <main className="catalog-main">
            
            {/* Catalog Grid Header */}
            <div className="catalog-grid-header">
              <div className="results-count">
                Showing <span>{filteredProducts.length}</span> parts {searchTerm && `for "${searchTerm}"`}
              </div>
              
              <div className="sort-select-wrapper">
                <SlidersHorizontal size={16} />
                <span>Sort by:</span>
                <select 
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="popular">Best Sellers</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Grid Decision: Stocked vs No Stocked */}
            {activeVehicle && totalCompatibleForVehicle === 0 ? (
              /* CASE 1: VEHICLE RESOLVED BUT 0 TOTAL PARTS STOCKED (e.g. Tesla Model 3) */
              <div 
                style={{ 
                  backgroundColor: 'var(--bg-secondary)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: 'var(--radius-lg)', 
                  padding: '3rem',
                  textAlign: 'center'
                }}
              >
                <PackageX size={48} style={{ color: 'var(--brand-color)', marginBottom: '1.5rem' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
                  No Parts Stocked for {activeVehicle.make} {activeVehicle.model}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '540px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
                  We resolved your vehicle as a <strong>{activeVehicle.year} {activeVehicle.make} {activeVehicle.model}</strong>. 
                  However, we do not currently stock off-the-shelf parts for this specific model. 
                  Fill in the form below and our sourcing team will check our supplier network to find the part for you.
                </p>

                {/* Sourcing Quote Form */}
                {!quoteSubmitted ? (
                  <form 
                    onSubmit={handleQuoteSubmit} 
                    style={{ 
                      maxWidth: '480px', 
                      margin: '0 auto', 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '1rem',
                      textAlign: 'left',
                      backgroundColor: 'var(--bg-tertiary)',
                      padding: '2rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      Request a Sourcing Quote
                    </h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Your Name</label>
                      <input 
                        type="text" 
                        required 
                        className="search-input" 
                        style={{ padding: '0.6rem 1rem' }} 
                        value={quoteName}
                        onChange={(e) => setQuoteName(e.target.value)}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Email Address</label>
                      <input 
                        type="email" 
                        required 
                        className="search-input" 
                        style={{ padding: '0.6rem 1rem' }} 
                        value={quoteEmail}
                        onChange={(e) => setQuoteEmail(e.target.value)}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>What part do you need?</label>
                      <textarea 
                        required 
                        rows="3"
                        placeholder="e.g. Passenger side wing mirror glass (heated)"
                        className="search-input" 
                        style={{ padding: '0.6rem 1rem', resize: 'vertical', fontFamily: 'inherit' }} 
                        value={quotePart}
                        onChange={(e) => setQuotePart(e.target.value)}
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="btn-primary btn" 
                      style={{ width: '100%', height: '44px', marginTop: '0.5rem', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}
                    >
                      <Send size={16} />
                      Submit Sourcing Request
                    </button>
                  </form>
                ) : (
                  <div 
                    style={{ 
                      maxWidth: '480px', 
                      margin: '0 auto', 
                      backgroundColor: 'rgba(16, 185, 129, 0.05)',
                      border: '1px solid rgba(16, 185, 129, 0.2)',
                      padding: '2.5rem 2rem',
                      borderRadius: 'var(--radius-md)'
                    }}
                  >
                    <CheckCircle2 size={40} style={{ color: 'var(--success-color)', marginBottom: '1rem' }} />
                    <h4 style={{ color: 'var(--success-color)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                      Request Submitted!
                    </h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                      Thank you, <strong>{quoteName}</strong>. Our sourcing team has received your request for the <strong>{activeVehicle.make} {activeVehicle.model}</strong> part. 
                      We will check our manufacturer network and email you a custom quote at <strong>{quoteEmail}</strong> within 2 hours.
                    </p>
                    <button className="btn-secondary btn" onClick={handleResetQuote} style={{ fontSize: '0.8rem' }}>
                      Submit Another Request
                    </button>
                  </div>
                )}
              </div>
            ) : filteredProducts.length > 0 ? (
              /* CASE 2: WE HAVE MATCHING PRODUCTS */
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    activeVehicle={activeVehicle}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            ) : (
              /* CASE 3: COMPATIBLE PARTS EXIST BUT CURRENT FILTERS REDUCED RESULTS TO 0 */
              <div className="no-results">
                <PackageX size={48} />
                <h3>No compatible parts found</h3>
                <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: '400px', margin: '0.5rem auto 1.5rem' }}>
                  {activeVehicle ? (
                    `We do stock parts for your ${activeVehicle.make} ${activeVehicle.model}, but none match your active filters.`
                  ) : (
                    'Try adjusting your filters, clearing your search query, or checking a different registration number.'
                  )}
                </p>
                <button 
                  className="btn-secondary btn" 
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedBrands([]);
                    setMaxPrice(500);
                    setOnlyCompatible(true);
                    onSearchChange('');
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>

        </div>
      </div>
    </section>
  );
}
