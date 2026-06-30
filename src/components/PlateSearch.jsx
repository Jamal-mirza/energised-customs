import React, { useState, useEffect } from 'react';
import { ShieldCheck, Search, RefreshCw, AlertTriangle, Car, ListFilter } from 'lucide-react';
import { carsDatabase } from '../data/products';

export default function PlateSearch({ activeVehicle, onVehicleSelect, onClearVehicle }) {
  const [searchMode, setSearchMode] = useState('plate'); // 'plate' | 'manual'
  const [plateInput, setPlateInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState('');

  // Manual Selector States
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  const steps = [
    'Connecting to DVLA Database...',
    'Decoding VIN & Engine Code...',
    'Verifying Part Fitment Compatibility...'
  ];

  // Demo plates list
  const demoPlates = ['EN71 CUS', 'BU64 XPT', 'MW18 TXZ', 'GT17 GTI', 'DU15 DUC', 'TS22 EEE'];

  // Manual Selection Database
  const vehicleTree = {
    Ford: {
      models: ['Fiesta', 'Transit'],
      engines: {
        Fiesta: '1.0 EcoBoost',
        Transit: '2.2 TDCi'
      }
    },
    Vauxhall: {
      models: ['Corsa'],
      engines: {
        Corsa: '1.2 Petrol'
      }
    },
    Volkswagen: {
      models: ['Golf', 'Transporter'],
      engines: {
        Golf: '2.0 TSI GTI',
        Transporter: '2.0 TDI'
      }
    },
    BMW: {
      models: ['3 Series', '1 Series'],
      engines: {
        '3 Series': '2.0 320d',
        '1 Series': '1.5 118i'
      }
    },
    Fiat: {
      models: ['Ducato'],
      engines: {
        Ducato: '2.3 D'
      }
    },
    Renault: {
      models: ['Trafic'],
      engines: {
        Trafic: '1.6 dCi'
      }
    },
    Audi: {
      models: ['A3', 'A4'],
      engines: {
        A3: '2.0 TFSI',
        A4: '2.0 TDI'
      }
    },
    Mercedes: {
      models: ['A-Class', 'C-Class'],
      engines: {
        'A-Class': '1.5 A180d',
        'C-Class': '2.0 C220d'
      }
    },
    Peugeot: {
      models: ['208', '3008'],
      engines: {
        '208': '1.2 PureTech',
        '3008': '1.5 BlueHDi'
      }
    },
    Mazda: {
      models: ['Mazda 3', 'CX-5'],
      engines: {
        'Mazda 3': '2.0 SkyActiv',
        'CX-5': '2.2 SkyActiv-D'
      }
    },
    Toyota: {
      models: ['Yaris', 'RAV4'],
      engines: {
        Yaris: '1.5 Hybrid',
        RAV4: '2.5 Hybrid'
      }
    }
  };

  const makes = Object.keys(vehicleTree);
  const models = selectedMake ? vehicleTree[selectedMake].models : [];
  
  // Generate years from 2006 to 2024
  const years = [];
  for (let y = 2024; y >= 2006; y--) {
    years.push(y);
  }

  // Handle Make change
  const handleMakeChange = (e) => {
    setSelectedMake(e.target.value);
    setSelectedModel('');
    setSelectedYear('');
    setError('');
  };

  const handlePlateSearch = (e) => {
    if (e) e.preventDefault();
    setError('');
    
    const normalizedPlate = plateInput.replace(/\s+/g, '').toUpperCase();
    
    if (!normalizedPlate) {
      setError('Please enter a valid registration.');
      return;
    }

    setLoading(true);
    setLoadingStep(0);
  };

  // Simulate loading steps for plate search
  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          finishPlateSearch();
          return prev;
        }
      });
    }, 800);

    return () => clearInterval(interval);
  }, [loading]);

  const finishPlateSearch = () => {
    const normalizedPlate = plateInput.replace(/\s+/g, '').toUpperCase();
    const vehicle = carsDatabase[normalizedPlate];

    setLoading(false);
    if (vehicle) {
      onVehicleSelect({ ...vehicle, plate: plateInput.toUpperCase() });
      setPlateInput('');
    } else {
      setError('Registration not found. Try a demo plate or search manually.');
    }
  };

  const handleDemoClick = (demoPlate) => {
    setSearchMode('plate');
    setPlateInput(demoPlate);
    setError('');
    setLoading(true);
    setLoadingStep(0);
  };

  const handleManualSearch = (e) => {
    e.preventDefault();
    if (!selectedMake || !selectedModel || !selectedYear) {
      setError('Please select Make, Model and Year.');
      return;
    }

    const engine = vehicleTree[selectedMake].engines[selectedModel] || 'Standard Engine';
    
    const manualVehicle = {
      make: selectedMake,
      model: selectedModel,
      year: parseInt(selectedYear),
      engine: engine,
      trim: 'Manual Selection',
      fuel: 'Petrol/Diesel',
      power: 'Standard Power',
      color: 'N/A',
      plate: 'MANUAL'
    };

    onVehicleSelect(manualVehicle);
    
    // Clear selections
    setSelectedMake('');
    setSelectedModel('');
    setSelectedYear('');
  };

  return (
    <div className="plate-search-card">
      {!activeVehicle ? (
        <div className="uk-plate-container">
          
          {/* Mode Selector Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', gap: '1rem' }}>
            <button
              onClick={() => { setSearchMode('plate'); setError(''); }}
              style={{
                paddingBottom: '0.5rem',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: searchMode === 'plate' ? 'var(--brand-color)' : 'var(--text-secondary)',
                borderBottom: searchMode === 'plate' ? '2px solid var(--brand-color)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Car size={16} />
              Number Plate
            </button>
            <button
              onClick={() => { setSearchMode('manual'); setError(''); }}
              style={{
                paddingBottom: '0.5rem',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: searchMode === 'manual' ? 'var(--brand-color)' : 'var(--text-secondary)',
                borderBottom: searchMode === 'manual' ? '2px solid var(--brand-color)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <ListFilter size={16} />
              Select Manually
            </button>
          </div>

          {/* --- MODE 1: PLATE SEARCH --- */}
          {searchMode === 'plate' && (
            <>
              <div className="plate-search-title" style={{ display: 'none' }}>
                <Search size={20} />
                <h3>Search by UK Number Plate</h3>
              </div>
              
              <form onSubmit={handlePlateSearch}>
                <div className="uk-plate-wrapper">
                  <div className="uk-plate-side">
                    <div className="uk-plate-flag" style={{ fontSize: '0.6rem' }}>GB</div>
                    <div style={{ fontSize: '9px', opacity: 0.8 }}>🇬🇧</div>
                  </div>
                  <input
                    type="text"
                    placeholder="ENTER REG"
                    maxLength="8"
                    className="uk-plate-input"
                    value={plateInput}
                    onChange={(e) => setPlateInput(e.target.value)}
                    disabled={loading}
                  />
                </div>
                
                <button 
                  type="submit" 
                  className="btn-primary btn" 
                  style={{ width: '100%', marginTop: '1rem', height: '48px' }}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <RefreshCw className="spin" size={16} />
                      Searching...
                    </>
                  ) : (
                    'Find Compatible Parts'
                  )}
                </button>
              </form>

              {loading && (
                <div className="plate-loading-container">
                  {steps.map((step, idx) => {
                    let statusClass = 'loading-step';
                    let icon = <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid rgba(255, 255, 255, 0.1)' }} />;
                    
                    if (idx < loadingStep) {
                      statusClass = 'loading-step completed';
                      icon = <ShieldCheck size={16} style={{ color: 'var(--success-color)' }} />;
                    } else if (idx === loadingStep) {
                      statusClass = 'loading-step active';
                      icon = <div className="loading-spinner-small" />;
                    }
                    
                    return (
                      <div key={idx} className={statusClass}>
                        {icon}
                        <span>{step}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* --- MODE 2: MANUAL SEARCH --- */}
          {searchMode === 'manual' && (
            <form onSubmit={handleManualSearch} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Select Make</label>
                <select 
                  className="sort-select" 
                  style={{ width: '100%', padding: '0.65rem 1rem' }}
                  value={selectedMake}
                  onChange={handleMakeChange}
                >
                  <option value="">-- Choose Make --</option>
                  {makes.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Select Model</label>
                <select 
                  className="sort-select" 
                  style={{ width: '100%', padding: '0.65rem 1rem' }}
                  disabled={!selectedMake}
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                >
                  <option value="">-- Choose Model --</option>
                  {models.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Select Year</label>
                <select 
                  className="sort-select" 
                  style={{ width: '100%', padding: '0.65rem 1rem' }}
                  disabled={!selectedModel}
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  <option value="">-- Choose Year --</option>
                  {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>

              <button 
                type="submit" 
                className="btn-primary btn" 
                style={{ width: '100%', marginTop: '0.5rem', height: '44px' }}
              >
                Select Vehicle
              </button>
            </form>
          )}

          {error && (
            <div style={{ display: 'flex', gap: '0.5rem', color: 'var(--error-color)', fontSize: '0.85rem', marginTop: '0.75rem', alignItems: 'center' }}>
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          {searchMode === 'plate' && (
            <div className="plate-help-text" style={{ marginTop: '1rem' }}>
              <p>
                Demo Plates: {' '}
                {demoPlates.map((p, i) => (
                  <React.Fragment key={p}>
                    <span onClick={() => handleDemoClick(p)} style={{ fontWeight: 'bold' }}>{p}</span>
                    {i < demoPlates.length - 1 ? ', ' : ''}
                  </React.Fragment>
                ))}
              </p>
            </div>
          )}

        </div>
      ) : (
        /* --- VEHICLE ACTIVE STATE --- */
        <div className="fitment-success-card">
          <div className="plate-search-title">
            <ShieldCheck size={20} style={{ color: 'var(--success-color)' }} />
            <h3>Guaranteed Fitment Active</h3>
          </div>
          
          {/* Virtual License Plate of Active Vehicle if searched by plate */}
          {activeVehicle.plate !== 'MANUAL' ? (
            <div className="uk-plate-wrapper" style={{ height: '60px', opacity: 0.9, pointerEvents: 'none', marginBottom: '0.5rem' }}>
              <div className="uk-plate-side" style={{ padding: '4px 0' }}>
                <div className="uk-plate-flag" style={{ fontSize: '0.55rem' }}>GB</div>
                <div style={{ fontSize: '8px', opacity: 0.8 }}>🇬🇧</div>
              </div>
              <div className="uk-plate-input" style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {activeVehicle.plate}
              </div>
            </div>
          ) : (
            <div 
              style={{ 
                backgroundColor: 'var(--bg-tertiary)', 
                border: '1px solid var(--border-color)', 
                borderRadius: 'var(--radius-md)', 
                padding: '0.5rem 1rem', 
                textAlign: 'center',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                color: 'var(--brand-color)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem'
              }}
            >
              Manual Selection
            </div>
          )}

          <div className="vehicle-details-badge">
            <div className="vehicle-title">
              <ShieldCheck size={18} />
              <span>{activeVehicle.make} {activeVehicle.model}</span>
            </div>
            <div className="vehicle-meta-grid">
              <div className="vehicle-meta-item">Year: <span>{activeVehicle.year}</span></div>
              <div className="vehicle-meta-item">Engine: <span>{activeVehicle.engine}</span></div>
              {activeVehicle.plate !== 'MANUAL' && (
                <>
                  <div className="vehicle-meta-item">Trim: <span>{activeVehicle.trim}</span></div>
                  <div className="vehicle-meta-item">Power: <span>{activeVehicle.power}</span></div>
                </>
              )}
            </div>
          </div>

          <button 
            onClick={onClearVehicle} 
            className="btn-secondary btn" 
            style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}
          >
            Clear Fitment & Search New
          </button>
        </div>
      )}
    </div>
  );
}
