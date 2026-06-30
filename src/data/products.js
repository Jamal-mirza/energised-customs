export const products = [
  // --- MIRRORS & EXTERIOR ---
  {
    id: 'prod-1',
    title: 'Electric Wing Mirror Assembly (Passenger Side - Left)',
    category: 'mirrors',
    brand: 'Energized OEM',
    price: 64.99,
    oemNumber: '1808479',
    rating: 4.8,
    reviewsCount: 24,
    description: 'Complete replacement wing mirror assembly. Features electric adjustment, integrated amber indicator lens, and heated glass for quick defrosting. Primed and ready for painting.',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Left Hand Side (Passenger)',
      operation: 'Electric Adjustment',
      features: 'Heated, Integrated Indicator',
      finish: 'Primed (Ready to Paint)',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.5 TDCi' }
    ]
  },
  {
    id: 'prod-2',
    title: 'Replacement Wing Mirror Glass (Driver Side - Right)',
    category: 'mirrors',
    brand: 'Energized OEM',
    price: 12.49,
    oemNumber: '13264720',
    rating: 4.6,
    reviewsCount: 41,
    description: 'High-quality replacement mirror glass with adhesive backing. Features premium chrome-plated glass with spherical wide-angle view to eliminate blind spots. Designed to fit directly over damaged glass.',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Right Hand Side (Driver)',
      glassType: 'Aspherical (Blind Spot Assist)',
      backing: 'Adhesive Backed (Clip-on)',
      heating: 'Non-Heated (Heated version available)',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.2 Petrol' },
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.4 Petrol' }
    ]
  },
  {
    id: 'prod-3',
    title: 'Gloss Black Wing Mirror Covers (M-Style Pair)',
    category: 'mirrors',
    brand: 'Energized Custom Upgrade',
    price: 34.99,
    oemNumber: '51167308683-PR',
    rating: 4.9,
    reviewsCount: 88,
    description: 'Add a sporty, aggressive look to your vehicle with our M-Style gloss black replacement wing mirror covers. Manufactured from durable ABS plastic and finished in deep high-gloss black. Full clip-on replacement.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Left & Right (Pair)',
      material: 'High-Grade ABS Plastic',
      color: 'Gloss Black (Piano Black)',
      installation: 'Direct Clip-on Replacement',
      warranty: '24 Months'
    },
    compatibility: [
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320d' },
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320i' },
      { make: 'BMW', model: '1 Series', years: [2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '1.5 118i' }
    ]
  },
  {
    id: 'prod-4',
    title: 'Dynamic LED Smoked Mirror Indicator Lenses',
    category: 'mirrors',
    brand: 'Energized Custom Upgrade',
    price: 28.99,
    oemNumber: '5G0949101-SM',
    rating: 5.0,
    reviewsCount: 57,
    description: 'Upgrade to modern dynamic sweeping indicators. These smoked lenses feature high-intensity amber LEDs that sweep outward when activated. Canbus error-free, simple plug-and-play installation.',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Left & Right (Pair)',
      lensColor: 'Smoked / Tinted',
      lightSource: 'Dynamic Sweeping LED',
      canbus: '100% Error Free',
      warranty: '18 Months'
    },
    compatibility: [
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 TSI GTI' },
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 TDI' }
    ]
  },

  // --- VEHICLE LIGHTING ---
  {
    id: 'prod-5',
    title: 'OEM Replacement Headlight Assembly (Passenger Side)',
    category: 'lighting',
    brand: 'Energized OEM',
    price: 119.99,
    oemNumber: '1801458',
    rating: 4.7,
    reviewsCount: 15,
    description: 'Standard halogen replacement headlight assembly. Manufactured to strict OEM specifications to guarantee perfect fitment and alignment. Bulb types H7/H1 (not included). Fully E-marked and road legal.',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Left Hand Side (Passenger)',
      bulbType: 'H7/H1 Halogen',
      leveling: 'Electric (Motor Included)',
      homologation: 'E-marked (ECE Approved)',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.5 TDCi' }
    ]
  },
  {
    id: 'prod-6',
    title: 'Dark Smoked 3D LED Tail Lights (Upgrade Pair)',
    category: 'lighting',
    brand: 'Energized Custom Upgrade',
    price: 249.99,
    oemNumber: '8V3945095-LED',
    rating: 4.9,
    reviewsCount: 32,
    description: 'Transform the rear styling of your vehicle. Features premium 3D LED fiber-optic bars for running lights, bright LED brake lights, and dynamic scrolling indicators. Housed in an aggressive smoked-black casing.',
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Left & Right (Outer + Inner Pair)',
      technology: 'Full LED (No Bulbs Required)',
      lensColor: 'Smoked Cherry Black',
      functions: 'DRL, Brake, Dynamic Indicator, Fog',
      warranty: '24 Months'
    },
    compatibility: [
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320d' },
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320i' }
    ]
  },
  {
    id: 'prod-7',
    title: 'Osram Night Breaker 200 H7 Halogen Bulbs (Twin Pack)',
    category: 'lighting',
    brand: 'Osram',
    price: 24.99,
    oemNumber: '64210NB200-HCB',
    rating: 4.8,
    reviewsCount: 112,
    description: 'The most powerful halogen bulb from Osram. Provides up to 200% more brightness, up to 150m long beam, and a 20% whiter light compared to the minimum legal standard. Ideal upgrade for night driving safety.',
    image: 'https://images.unsplash.com/photo-1558441719-ff34b0524a24?auto=format&fit=crop&q=80&w=600',
    specs: {
      fitting: 'H7 (PX26d)',
      voltage: '12V',
      wattage: '55W',
      quantity: '2 Bulbs (Twin Pack)',
      roadLegal: 'Yes (ECE R37 Approved)'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.2 Petrol' },
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320d' },
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 TDI' }
    ]
  },

  // --- SUSPENSION & STEERING ---
  {
    id: 'prod-8',
    title: 'Eibach Pro-Kit Lowering Springs (30mm/25mm Drop)',
    category: 'suspension',
    brand: 'Eibach',
    price: 169.99,
    oemNumber: 'E10-15-021-02-22',
    rating: 4.9,
    reviewsCount: 63,
    description: 'Improve handling and aesthetics. The Eibach Pro-Kit lowers your vehicle\'s center of gravity, reducing squat during acceleration, body roll in corners, and excessive nose-dive under braking.',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600',
    specs: {
      loweringFront: '30mm',
      loweringRear: '25mm',
      springType: 'Progressive Rate Springs',
      certification: 'TÜV Approved',
      warranty: '5 Years'
    },
    compatibility: [
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 TSI GTI' },
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 TDI' }
    ]
  },
  {
    id: 'prod-9',
    title: 'Powerflex Polyurethane Front Wishbone Rear Bush Kit',
    category: 'suspension',
    brand: 'Powerflex',
    price: 68.50,
    oemNumber: 'PFF19-1502',
    rating: 4.8,
    reviewsCount: 29,
    description: 'High-performance polyurethane suspension bushes. Offering prolonged tyre life, improved performance, increased safety, and better steering response compared to standard rubber bushes. Road Series (Purple).',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Wishbone (Rear Bush)',
      material: 'Polyurethane (80 Shore A)',
      quantity: '2 Bushes (Full Axle Set)',
      series: 'Road Series',
      warranty: 'Lifetime Warranty'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.5 TDCi' }
    ]
  },
  {
    id: 'prod-10',
    title: 'Front Suspension Wishbone Control Arm (Left Hand Side)',
    category: 'suspension',
    brand: 'Energized OEM',
    price: 48.99,
    oemNumber: '2119864',
    rating: 4.6,
    reviewsCount: 19,
    description: 'Premium replacement front lower control arm. Supplied complete with high-grade rubber bushings and pre-pressed ball joint. Anti-corrosive coating applied for extended service life.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (Left Hand Side Lower)',
      includes: 'Bushings & Ball Joint Pre-fitted',
      material: 'High-Tensile Pressed Steel',
      weight: '3.4 kg',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.5 TDCi' }
    ]
  },
  {
    id: 'prod-11',
    title: 'Heavy Duty Front Anti-Roll Bar Drop Links (Pair)',
    category: 'suspension',
    brand: 'Energized OEM',
    price: 22.49,
    oemNumber: '1851900-HD',
    rating: 4.7,
    reviewsCount: 38,
    description: 'Upgraded heavy duty drop links designed to eliminate knocking noises from the front suspension. Features larger ball joints, high-grade grease, and durable synthetic rubber dust boots to withstand harsh UK winter roads.',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (Left & Right Pair)',
      specification: 'Heavy Duty (Upgraded Joint Diameter)',
      nuts: 'Self-locking Flange Nuts Included',
      warranty: '24 Months'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.2 Petrol' },
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 TDI' }
    ]
  },

  // --- BRAKES ---
  {
    id: 'prod-12',
    title: 'Brembo coated Front Brake Discs (Pair)',
    category: 'brakes',
    brand: 'Brembo',
    price: 89.99,
    oemNumber: '09.B970.11',
    rating: 4.9,
    reviewsCount: 74,
    description: 'Premium UV-coated front brake discs. High carbon metallurgy reduces brake noise and heat dissipation. The innovative UV paint coating offers exceptional corrosion resistance and a clean, metallic look through alloy wheels.',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (Left & Right Pair)',
      type: 'Ventilated, UV Coated',
      diameter: '312mm',
      thickness: '25mm (Min: 22mm)',
      studs: '5 Hole',
      warranty: '24 Months'
    },
    compatibility: [
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 TSI GTI' },
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320i' }
    ]
  },
  {
    id: 'prod-13',
    title: 'Brembo Premium Front Brake Pads (Axle Set)',
    category: 'brakes',
    brand: 'Brembo',
    price: 39.99,
    oemNumber: 'P85126',
    rating: 4.8,
    reviewsCount: 92,
    description: 'Brembo brake pads are engineered for outstanding stopping power and comfort. Features a multi-layer red shim to dampen vibrations and noise, and an advanced friction material compound that minimises dust build-up.',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (4 Pads Set)',
      sensor: 'Includes Acoustic Wear Sensor',
      material: 'Low-Metallic Premium Friction',
      thickness: '19.5mm',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 TSI GTI' },
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 TDI' },
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320i' }
    ]
  },
  {
    id: 'prod-14',
    title: 'Front Brake Caliper (Left Passenger Side)',
    category: 'brakes',
    brand: 'Energized OEM',
    price: 54.99,
    oemNumber: '1734547',
    rating: 4.5,
    reviewsCount: 12,
    description: 'Brand new brake caliper assembly. No surcharge or core return required. Rigorously pressure-tested during manufacturing. Featuring a pre-lubricated piston and high-quality seals to prevent fluid leaks.',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (Left Hand Side)',
      pistonDiameter: '57mm',
      brakeSystem: 'Ate-Teves',
      condition: '100% Brand New (No Core Surcharge)',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.5 TDCi' }
    ]
  },

  // --- ENGINE & ELECTRICS ---
  {
    id: 'prod-15',
    title: 'Bosch High Output 12V Ignition Coil Pack',
    category: 'engine',
    brand: 'Bosch',
    price: 29.99,
    oemNumber: '0221604115',
    rating: 4.8,
    reviewsCount: 51,
    description: 'Ensure reliable ignition and smooth engine operation. Engineered by Bosch to meet or exceed OEM performance. Provides consistent voltage output, excellent temperature resistance, and vibration dampening.',
    image: 'https://images.unsplash.com/photo-1597735881932-d9664c9675d2?auto=format&fit=crop&q=80&w=600',
    specs: {
      voltage: '12V',
      sparkPlugs: 'Direct Fitting (Pencil Coil)',
      terminals: '4-Pin Connector',
      material: 'High-Durability Epoxy Resin',
      warranty: '24 Months'
    },
    compatibility: [
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 TSI GTI' },
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.2 Petrol' }
    ]
  },
  {
    id: 'prod-16',
    title: 'Coolant Expansion Tank Reservoir with Pressure Cap',
    category: 'engine',
    brand: 'Energized OEM',
    price: 19.99,
    oemNumber: '1777350',
    rating: 4.7,
    reviewsCount: 33,
    description: 'Heavy duty replacement coolant expansion tank. Manufactured from premium heat-stabilised plastic to withstand high cooling system pressures. Includes a calibrated pressure-release radiator cap.',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=600',
    specs: {
      includes: 'Calibrated 1.4 Bar Pressure Cap',
      material: 'Polypropylene (Heat-Resistant)',
      sensorPort: 'No Sensor Port',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.0 EcoBoost' },
      { make: 'Ford', model: 'Fiesta', years: [2017, 2018, 2019, 2020, 2021, 2022], engine: '1.5 TDCi' }
    ]
  },
  {
    id: 'prod-17',
    title: 'Electric Window Regulator Front Left (N/S - 5 Door)',
    category: 'engine',
    brand: 'Energized OEM',
    price: 34.99,
    oemNumber: '5K4837461A',
    rating: 4.6,
    reviewsCount: 22,
    description: 'Complete replacement electric window regulator mechanism. Designed to restore smooth window operation. Highly durable cable guide pulleys and reinforced sliders prevent early failure. Motor not included (uses original).',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (Left Hand Side / Nearside)',
      operation: 'Electric (Without Motor)',
      doors: 'Fits 5-Door Models Only',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 TDI' },
      { make: 'Volkswagen', model: 'Golf', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 TSI GTI' }
    ]
  },
  {
    id: 'prod-18',
    title: 'Premium 12V Starter Motor (1.2 kW)',
    category: 'engine',
    brand: 'Energized OEM',
    price: 72.99,
    oemNumber: '55578911',
    rating: 4.8,
    reviewsCount: 16,
    description: 'High-torque starter motor designed to ensure quick, reliable starting in all weather conditions. Features sealed bearings and a reinforced solenoid casing for maximum longevity. 100% brand new unit.',
    image: 'https://images.unsplash.com/photo-1597735881932-d9664c9675d2?auto=format&fit=crop&q=80&w=600',
    specs: {
      voltage: '12V',
      power: '1.2 kW',
      teeth: '9/10 Pinion Teeth',
      rotation: 'Clockwise Rotation',
      warranty: '18 Months'
    },
    compatibility: [
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.2 Petrol' },
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.4 Petrol' }
    ]
  },

  // --- SENSORS & BEARINGS ---
  {
    id: 'prod-19',
    title: 'Bosch ABS Wheel Speed Sensor (Front Axle)',
    category: 'engine',
    brand: 'Bosch',
    price: 24.99,
    oemNumber: '34526791223',
    rating: 4.9,
    reviewsCount: 45,
    description: 'Premium ABS wheel speed sensor. Accurately measures wheel rotation speeds and communicates with the ABS/ESC control module. Waterproof connectors and shielded wiring ensure a reliable signal.',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (Fits Left or Right)',
      sensorType: 'Active Hall Sensor',
      length: '650mm Cable',
      warranty: '24 Months'
    },
    compatibility: [
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320d' },
      { make: 'BMW', model: '3 Series', years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '2.0 320i' },
      { make: 'BMW', model: '1 Series', years: [2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], engine: '1.5 118i' }
    ]
  },
  {
    id: 'prod-20',
    title: 'Front Wheel Bearing Kit with Hub Assembly',
    category: 'suspension',
    brand: 'Energized OEM',
    price: 44.99,
    oemNumber: 'VKBA6780',
    rating: 4.7,
    reviewsCount: 27,
    description: 'Complete wheel bearing kit with integrated ABS encoder ring and wheel hub. Precision-engineered using high-grade bearing steel to withstand heavy loads and reduce rolling resistance.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Axle (Left or Right)',
      flangeDiameter: '136mm',
      absRing: 'Integrated Magnetic ABS Ring (43 Teeth)',
      includes: 'Axle Hub Nut & Mounting Bolts',
      warranty: '12 Months'
    },
    compatibility: [
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.2 Petrol' },
      { make: 'Vauxhall', model: 'Corsa', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.4 Petrol' }
    ]
  },

  // --- VAN PARTS (TOP SELLERS FROM USER IMAGE) ---
  {
    id: 'van-1',
    title: 'Fiat Ducato 2006-2020 Long Arm Electric Black Wing Door Mirror Right Side',
    category: 'mirrors',
    brand: 'Energized OEM',
    price: 58.95,
    oemNumber: '735424423',
    rating: 5.0,
    reviewsCount: 12,
    description: 'High-quality replacement long arm electric wing door mirror. Features integrated side indicator, heated mirror glass, and full electric adjustment. Designed specifically for commercial vans with wide bodies.',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Right Hand Side (Driver)',
      type: 'Long Arm (Electric Adjustment)',
      features: 'Heated Glass, Indicator Included',
      color: 'Textured Black',
      warranty: '12 Months'
    },
    isTopSeller: true,
    compatibility: [
      { make: 'Fiat', model: 'Ducato', years: [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.3 D' },
      { make: 'Fiat', model: 'Ducato', years: [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 D' }
    ]
  },
  {
    id: 'van-2',
    title: 'Renault Trafic Business 2014-2020 Electric Wing Door Mirror Black Passenger Side',
    category: 'mirrors',
    brand: 'Energized OEM',
    price: 42.95,
    oemNumber: '963025418R',
    rating: 5.0,
    reviewsCount: 28,
    description: 'Electric wing mirror replacement assembly for Renault Trafic. Complete unit featuring textured black casing, electrically adjustable glass, and temperature sensor. Plug-and-play installation.',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Left Hand Side (Passenger)',
      type: 'Short Arm (Electric)',
      features: 'Heated Glass, Temp Sensor',
      color: 'Textured Black',
      warranty: '12 Months'
    },
    isTopSeller: true,
    compatibility: [
      { make: 'Renault', model: 'Trafic', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 dCi' },
      { make: 'Renault', model: 'Trafic', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 dCi' }
    ]
  },
  {
    id: 'van-3',
    title: 'Renault Trafic Business 2014-2020 Electric Wing Door Mirror Black Drivers Side',
    category: 'mirrors',
    brand: 'Energized OEM',
    price: 42.95,
    oemNumber: '963013839R',
    rating: 4.8,
    reviewsCount: 28,
    description: 'Electric wing mirror replacement assembly for Renault Trafic. Complete unit featuring textured black casing and electrically adjustable heated glass. Built to match OEM fitment exactly.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Right Hand Side (Driver)',
      type: 'Short Arm (Electric)',
      features: 'Heated Glass',
      color: 'Textured Black',
      warranty: '12 Months'
    },
    isTopSeller: true,
    compatibility: [
      { make: 'Renault', model: 'Trafic', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '1.6 dCi' },
      { make: 'Renault', model: 'Trafic', years: [2014, 2015, 2016, 2017, 2018, 2019, 2020], engine: '2.0 dCi' }
    ]
  },
  {
    id: 'van-4',
    title: 'VW Transporter T5/T6 2003-2021 Front Right Door Lock Actuator Mechanism',
    category: 'engine',
    brand: 'Energized OEM',
    price: 19.95,
    oemNumber: '7E1837016A',
    rating: 4.9,
    reviewsCount: 12,
    description: 'Replacement front right door lock actuator mechanism for Volkswagen Transporter. Restores remote central locking functionality. Features a reinforced plastic housing and premium internal micro-switches.',
    image: 'https://images.unsplash.com/photo-1597735881932-d9664c9675d2?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Front Right (Driver Side)',
      connection: '9-Pin Connector',
      locking: 'Central Locking Actuator',
      warranty: '12 Months'
    },
    isTopSeller: true,
    compatibility: [
      { make: 'Volkswagen', model: 'Transporter', years: [2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021], engine: '2.0 TDI' },
      { make: 'Volkswagen', model: 'Transporter', years: [2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021], engine: '1.9 TDI' }
    ]
  },
  {
    id: 'van-5',
    title: 'Ford Transit Van Mk7 4/2006-> Manual Short Arm Wing Door Mirror Drivers Side',
    category: 'mirrors',
    brand: 'Energized OEM',
    price: 39.95,
    oemNumber: '1421685',
    rating: 4.7,
    reviewsCount: 14,
    description: 'Manual replacement short arm wing door mirror assembly. Perfect fitment for Ford Transit Mk7. Features manual adjustment and textured black durable outer cover. E-marked and fully road legal.',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=600',
    specs: {
      position: 'Right Hand Side (Driver)',
      type: 'Short Arm (Manual Adjustment)',
      color: 'Textured Black',
      warranty: '12 Months'
    },
    isTopSeller: true,
    compatibility: [
      { make: 'Ford', model: 'Transit', years: [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014], engine: '2.2 TDCi' },
      { make: 'Ford', model: 'Transit', years: [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014], engine: '2.4 TDCi' }
    ]
  }
];

export const carsDatabase = {
  // Cars
  'EN71CUS': {
    make: 'Ford',
    model: 'Fiesta',
    year: 2021,
    engine: '1.0 EcoBoost',
    trim: 'ST-Line Edition',
    fuel: 'Petrol (MHEV)',
    power: '125 BHP',
    color: 'Chrome Blue'
  },
  'BU64XPT': {
    make: 'Vauxhall',
    model: 'Corsa',
    year: 2014,
    engine: '1.2 Petrol',
    trim: 'Excite',
    fuel: 'Petrol',
    power: '85 BHP',
    color: 'Summit White'
  },
  'MW18TXZ': {
    make: 'BMW',
    model: '3 Series',
    year: 2018,
    engine: '2.0 320d',
    trim: 'M Sport LCI',
    fuel: 'Diesel',
    power: '190 BHP',
    color: 'Estoril Blue'
  },
  'GT17GTI': {
    make: 'Volkswagen',
    model: 'Golf',
    year: 2017,
    engine: '2.0 TSI GTI',
    trim: 'GTI Performance',
    fuel: 'Petrol',
    power: '245 BHP',
    color: 'Tornado Red'
  },
  // Vans (New Additions)
  'DU15DUC': {
    make: 'Fiat',
    model: 'Ducato',
    year: 2015,
    engine: '2.3 D',
    trim: 'MultiJet 130',
    fuel: 'Diesel',
    power: '130 BHP',
    color: 'Ice White'
  },
  'TR18TRA': {
    make: 'Renault',
    model: 'Trafic',
    year: 2018,
    engine: '1.6 dCi',
    trim: 'Business+',
    fuel: 'Diesel',
    power: '120 BHP',
    color: 'Mercury Silver'
  },
  'VW63HEY': {
    make: 'Volkswagen',
    model: 'Transporter',
    year: 2013,
    engine: '2.0 TDI',
    trim: 'T30 Highline (T5.1)',
    fuel: 'Diesel',
    power: '140 BHP',
    color: 'Reflex Silver'
  },
  'TR08VAN': {
    make: 'Ford',
    model: 'Transit',
    year: 2008,
    engine: '2.2 TDCi',
    trim: '350 Trend',
    fuel: 'Diesel',
    power: '110 BHP',
    color: 'Frozen White'
  },
  'TS22EEE': {
    make: 'Tesla',
    model: 'Model 3',
    year: 2022,
    engine: 'Long Range Dual Motor',
    trim: 'Long Range',
    fuel: 'Electric',
    power: '346 BHP',
    color: 'Pearl White'
  }
};
