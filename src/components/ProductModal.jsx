import React from 'react';
import { X, ShoppingCart, CheckCircle, AlertTriangle, HelpCircle, ShieldAlert } from 'lucide-react';

export default function ProductModal({ 
  product, 
  activeVehicle, 
  onClose, 
  onAddToCart,
  onOpenPlateSearch 
}) {
  if (!product) return null;

  // Check compatibility
  const checkCompatibility = () => {
    if (!activeVehicle) return 'unknown';
    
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

  const status = checkCompatibility();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-grid">
          {/* Left Column: Image */}
          <div className="modal-image-gallery">
            <img src={product.image} alt={product.title} />
          </div>

          {/* Right Column: Details */}
          <div className="modal-details-panel">
            <div>
              <span className="modal-brand">{product.brand}</span>
              <h2 className="modal-title" style={{ marginTop: '0.25rem' }}>{product.title}</h2>
            </div>

            {/* Price and OEM Row */}
            <div className="modal-price-row">
              <span className="modal-price">£{product.price.toFixed(2)}</span>
              <span className="modal-oem-badge">OEM Part: {product.oemNumber}</span>
            </div>

            {/* Compatibility Banner */}
            <div className="modal-compatibility-check">
              {status === 'compatible' && (
                <div className="compatibility-status compatible" style={{ color: 'var(--success-color)' }}>
                  <CheckCircle size={20} />
                  <div>
                    <strong>Guaranteed Fit</strong>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      This part is a confirmed fit for your {activeVehicle.year} {activeVehicle.make} {activeVehicle.model} ({activeVehicle.engine}).
                    </p>
                  </div>
                </div>
              )}

              {status === 'incompatible' && (
                <div className="compatibility-status incompatible" style={{ color: 'var(--error-color)' }}>
                  <ShieldAlert size={20} />
                  <div>
                    <strong>Does Not Fit Your Vehicle</strong>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      This part is not compatible with your {activeVehicle.year} {activeVehicle.make} {activeVehicle.model}.
                    </p>
                  </div>
                </div>
              )}

              {status === 'unknown' && (
                <div className="compatibility-status unknown" style={{ color: '#ffb800' }}>
                  <HelpCircle size={20} />
                  <div>
                    <strong>Check Fitment Compatibility</strong>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      Enter your registration to verify if this part fits your vehicle.{' '}
                      <span 
                        onClick={() => {
                          onClose();
                          onOpenPlateSearch();
                        }} 
                        style={{ color: 'var(--brand-color)', textDecoration: 'underline', cursor: 'pointer', fontWeight: 600 }}
                      >
                        Enter Plate
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Product Description</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {product.description}
              </p>
            </div>

            {/* Specifications Table */}
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Specifications</h4>
              <table className="modal-specs-table">
                <tbody>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <tr key={key}>
                      <td style={{ textTransform: 'capitalize' }}>
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </td>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add to Cart Action */}
            <button 
              className="btn-primary btn" 
              style={{ width: '100%', height: '48px', display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1rem' }}
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              disabled={status === 'incompatible'}
            >
              <ShoppingCart size={18} />
              {status === 'incompatible' ? 'Incompatible with Selected Vehicle' : 'Add to Shopping Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
