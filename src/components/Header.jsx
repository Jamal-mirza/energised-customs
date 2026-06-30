import React from 'react';
import { ShoppingBag, Search, Phone, ShieldCheck, Truck, Sparkles } from 'lucide-react';

export default function Header({ 
  cartCount, 
  onCartClick, 
  searchTerm, 
  onSearchChange,
  activeVehicle,
  onClearVehicle 
}) {
  return (
    <header className="header">
      {/* Top Bar with Trust and Contact Info */}
      <div className="header-top">
        <div className="container">
          <div className="header-top-left">
            <div className="header-top-item">
              <Truck size={14} />
              <span>FREE Next-Day UK Delivery on orders over £40</span>
            </div>
            <div className="header-top-item">
              <ShieldCheck size={14} />
              <span>OEM Quality Guaranteed</span>
            </div>
          </div>
          <div className="header-top-right">
            <div className="header-top-item">
              <Phone size={14} />
              <span>Support: 01952 610818</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="header-main">
        <div className="container">
          {/* Logo */}
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="logo-icon">E</div>
            <div className="logo-text">
              ENERGIZED<span>CUSTOMS</span>
            </div>
          </a>

          {/* Search Bar */}
          <div className="header-search">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search by part name, brand, or OEM number..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="header-actions">
            {activeVehicle && (
              <div className="fitment-banner-header" style={{ display: 'none' }}>
                {/* Responsive styling can show this or we handle it in PlateSearch */}
              </div>
            )}
            
            <button className="btn-secondary btn" onClick={() => {
              // Quick scroll to catalog
              const cat = document.getElementById('catalog');
              if (cat) cat.scrollIntoView({ behavior: 'smooth' });
            }}>
              Browse Parts
            </button>

            <button 
              className="btn-icon btn-glass cart-trigger btn" 
              onClick={onCartClick}
              aria-label="Open shopping cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Active Fitment Alert Banner below header if vehicle is active */}
      {activeVehicle && (
        <div className="fitment-banner-wrapper" style={{ animation: 'fadeIn 0.3s ease-in' }}>
          <div className="container">
            <div className="fitment-banner">
              <div className="fitment-banner-left">
                <ShieldCheck size={18} />
                <span>
                  FITMENT ACTIVE: Showing parts compatible with your <strong>{activeVehicle.year} {activeVehicle.make} {activeVehicle.model} ({activeVehicle.engine})</strong>
                </span>
              </div>
              <button className="fitment-clear-btn" onClick={onClearVehicle}>
                Clear Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
