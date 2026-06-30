import React from 'react';
import { ShoppingCart, Star, CheckCircle, AlertTriangle } from 'lucide-react';

export default function ProductCard({ 
  product, 
  activeVehicle, 
  onProductClick, 
  onAddToCart 
}) {
  // Check compatibility
  const getCompatibilityStatus = () => {
    if (!activeVehicle) return null;
    
    const isCompatible = product.compatibility.some(comp => {
      return (
        comp.make.toLowerCase() === activeVehicle.make.toLowerCase() &&
        comp.model.toLowerCase() === activeVehicle.model.toLowerCase() &&
        comp.engine.toLowerCase() === activeVehicle.engine.toLowerCase() &&
        comp.years.includes(activeVehicle.year)
      );
    });

    return isCompatible ? 'compatible' : 'incompatible';
  };

  const compatStatus = getCompatibilityStatus();

  return (
    <article className="product-card" onClick={() => onProductClick(product)}>
      {/* Image Gallery Wrapper */}
      <div className="product-card-image-wrapper">
        <img 
          src={product.image} 
          alt={product.title} 
          className="product-card-image"
          loading="lazy"
        />
        
        {/* Compatibility Badge overlay */}
        {compatStatus === 'compatible' && (
          <div className="badge badge-success product-compatibility-badge">
            <CheckCircle size={12} />
            <span>Guaranteed Fit</span>
          </div>
        )}
        {compatStatus === 'incompatible' && (
          <div className="badge product-compatibility-badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: 'var(--error-color)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <AlertTriangle size={12} />
            <span>Fits Other Models</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="product-card-content">
        <span className="product-card-brand">{product.brand}</span>
        <h3 className="product-card-title">{product.title}</h3>
        
        {/* Star Rating */}
        <div className="product-card-rating">
          <Star size={14} fill="currentColor" />
          <span>{product.rating.toFixed(1)} ({product.reviewsCount})</span>
        </div>

        {/* Footer */}
        <div className="product-card-footer" onClick={(e) => e.stopPropagation()}>
          <div className="product-card-price">
            <span className="price-amount">£{product.price.toFixed(2)}</span>
            <span className="oem-label">OEM: {product.oemNumber}</span>
          </div>
          
          <button 
            className="btn-primary btn-icon btn"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.title} to cart`}
            style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0 }}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
