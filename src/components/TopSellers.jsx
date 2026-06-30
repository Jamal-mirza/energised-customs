import React from 'react';
import { ShoppingCart, Star, CheckCircle } from 'lucide-react';

export default function TopSellers({ products, onProductClick, onAddToCart }) {
  // Filter top-selling products
  const topSellers = products.filter(p => p.isTopSeller);

  return (
    <section className="top-sellers-section" style={{ padding: '4rem 0', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Star size={24} style={{ color: 'var(--brand-color)' }} fill="var(--brand-color)" />
          Top-Selling Components
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {topSellers.map(product => (
            <div 
              key={product.id} 
              className="product-card" 
              onClick={() => onProductClick(product)}
              style={{ cursor: 'pointer' }}
            >
              {/* Image */}
              <div className="product-card-image-wrapper" style={{ aspectRatio: '1/1' }}>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="product-card-image" 
                />
              </div>

              {/* Content */}
              <div className="product-card-content" style={{ padding: '1.25rem' }}>
                <span className="product-card-brand">{product.brand}</span>
                <h3 
                  className="product-card-title" 
                  style={{ 
                    fontSize: '0.9rem', 
                    height: '2.8rem', 
                    lineHeight: '1.4', 
                    display: '-webkit-box', 
                    WebkitLineClamp: 2, 
                    WebkitBoxOrient: 'vertical', 
                    overflow: 'hidden',
                    marginBottom: '0.5rem'
                  }}
                >
                  {product.title}
                </h3>
                
                {/* Rating */}
                <div className="product-card-rating" style={{ marginBottom: '0.75rem' }}>
                  <Star size={12} fill="currentColor" />
                  <span style={{ fontSize: '0.75rem' }}>
                    ★★★★★ <span style={{ color: 'var(--text-secondary)' }}>({product.reviewsCount})</span>
                  </span>
                </div>

                {/* Footer */}
                <div className="product-card-footer" onClick={(e) => e.stopPropagation()} style={{ paddingTop: '0.75rem' }}>
                  <div className="product-card-price">
                    <span className="price-amount" style={{ fontSize: '1.15rem' }}>£{product.price.toFixed(2)} GBP</span>
                  </div>
                  
                  <button 
                    className="btn-primary btn-icon btn" 
                    onClick={() => onAddToCart(product)}
                    aria-label="Add to cart"
                    style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
