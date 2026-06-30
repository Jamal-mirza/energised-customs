import React from 'react';
import { Mail, Phone, MapPin, ExternalLink, ShieldAlert } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        
        {/* Footer Top Grid */}
        <div className="footer-grid">
          
          {/* Column 1: About */}
          <div className="footer-about">
            <h3 className="logo">
              <div className="logo-icon">E</div>
              <div className="logo-text">
                ENERGIZED<span>CUSTOMS</span>
              </div>
            </h3>
            <p>
              UK's leading supplier of quality aftermarket wing mirrors, styling upgrades, lighting, and suspension components. A family-run business dedicated to keeping your vehicle on the road safely.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={14} style={{ color: 'var(--brand-color)' }} />
                <span>01952 610818 (Mon - Fri: 9am - 5pm)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={14} style={{ color: 'var(--brand-color)' }} />
                <span>sales@energizedcustoms.co.uk</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={14} style={{ color: 'var(--brand-color)' }} />
                <span>Unit 1, Stafford Park 4, Telford, TF3 3BA, UK</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-column">
            <h4>Shop Categories</h4>
            <ul className="footer-links">
              <li><a href="#catalog">Wing Mirrors & Covers</a></li>
              <li><a href="#catalog">Headlights & Tail Lights</a></li>
              <li><a href="#catalog">Coilovers & Springs</a></li>
              <li><a href="#catalog">Brake Discs & Pads</a></li>
              <li><a href="#catalog">Replacement Sensors</a></li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div className="footer-column">
            <h4>Customer Service</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => e.preventDefault()}>Delivery & Shipping Info</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Easy 30-Day Returns</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Warranty Information</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>FAQ & Help Center</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Contact Our Experts</a></li>
            </ul>
          </div>

          {/* Column 4: Trust & Verification */}
          <div className="footer-column">
            <h4>Why Choose Us?</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontWeight: 'bold', fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <span>Trustpilot Reviews</span>
                </div>
                <div style={{ color: '#00b67a', fontSize: '1.25rem', fontWeight: 'bold', marginTop: '0.25rem' }}>
                  ★★★★★
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  Rated 4.9/5 based on over 12,500 verified customer reviews.
                </p>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <ShieldAlert size={16} style={{ color: 'var(--brand-color)' }} />
                <span>Fully compliant with UK Distance Selling Regulations.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} Energized Customs. All Rights Reserved. Rebuilt with React for demonstration.
          </div>
          
          <div className="payment-methods-grid">
            <div className="payment-badge">VISA</div>
            <div className="payment-badge">MC</div>
            <div className="payment-badge">AMEX</div>
            <div className="payment-badge">PAYPAL</div>
            <div className="payment-badge">APPLE PAY</div>
            <div className="payment-badge">SHOP PAY</div>
          </div>
        </div>

      </div>
    </footer>
  );
}
