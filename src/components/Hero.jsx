import React from 'react';
import PlateSearch from './PlateSearch';

export default function Hero({ activeVehicle, onVehicleSelect, onClearVehicle }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Marketing Message */}
          <div className="hero-content">
            <h1>
              Premium Car Parts.<br />
              <span>Perfect Fitment.</span>
            </h1>
            <p className="hero-description">
              Upgrade your vehicle with OEM-standard components, performance coilovers, and high-quality accessories. Get guaranteed compatibility in seconds using our smart number plate search.
            </p>
            
            <div className="hero-stats">
              <div className="stat-item">
                <h3>4.9★</h3>
                <p>Trustpilot Rating</p>
              </div>
              <div className="stat-item">
                <h3>100k+</h3>
                <p>Parts in Stock</p>
              </div>
              <div className="stat-item">
                <h3>Next-Day</h3>
                <p>UK Delivery</p>
              </div>
            </div>
          </div>

          {/* Right Column: License Plate Search Card */}
          <div className="hero-right">
            <PlateSearch 
              activeVehicle={activeVehicle}
              onVehicleSelect={onVehicleSelect}
              onClearVehicle={onClearVehicle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
