import { useState } from 'react'

const fleetData = {
  cars: [
    {
      name: 'Swift Dzire',
      seats: 4,
      ac: true,
      img: 'https://anttravels.com/images/cars/swift-dzire.jpg',
      fallback: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/swift-dzire-car-hire-on-rent-in-delhi',
      badge: 'Economy',
      desc: 'Perfect for small groups & couples',
    },
    {
      name: 'Toyota Innova',
      seats: 7,
      ac: true,
      img: 'https://anttravels.com/images/cars/innova.jpg',
      fallback: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/toyota-innova-car-hire-on-rent-in-delhi',
      badge: 'Popular',
      desc: 'Comfortable for family outings',
    },
    {
      name: 'Innova Crysta',
      seats: 7,
      ac: true,
      img: 'https://anttravels.com/images/cars/innova-crysta.jpg',
      fallback: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/car-hire-from-delhi-ncr-to-outstation-tour',
      badge: 'Premium',
      desc: 'Luxury SUV with plush interiors',
    },
    {
      name: 'Toyota Fortuner',
      seats: 7,
      ac: true,
      img: 'https://anttravels.com/images/cars/fortuner.jpg',
      fallback: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/toyota-fortuner-hire-in-delhi-ncr',
      badge: 'Luxury',
      desc: 'Premium SUV for VIP travel',
    },
  ],
  travellers: [
    {
      name: '9 Seater Luxury Traveller',
      seats: 9,
      ac: true,
      img: 'https://anttravels.com/images/travellers/9-seater.jpg',
      fallback: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/9-seater-tempo-traveller-hire-on-rent-in-delhi',
      badge: 'Compact',
      desc: 'Ideal for small group outings',
    },
    {
      name: '12 Seater Luxury Traveller',
      seats: 12,
      ac: true,
      img: 'https://anttravels.com/images/travellers/12-seater.jpg',
      fallback: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/12-seater-tempo-traveller-hire-on-rent-in-delhi',
      badge: 'Popular',
      desc: 'Best for family pilgrimage tours',
    },
    {
      name: '17 Seater Luxury Traveller',
      seats: 17,
      ac: true,
      img: 'https://anttravels.com/images/travellers/17-seater.jpg',
      fallback: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/17-seater-tempo-traveller-hire-on-rent-in-delhi',
      badge: 'Spacious',
      desc: 'Comfortable group travel solution',
    },
  ],
  buses: [
    {
      name: '21 Seater Luxury Bus',
      seats: 21,
      ac: true,
      img: 'https://anttravels.com/images/buses/21-seater.jpg',
      fallback: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/21-seater-luxury-bus-hire-in-delhi-ncr',
      badge: 'Mini Bus',
      desc: 'Perfect for corporate events',
    },
    {
      name: '45 Seater Volvo Coach',
      seats: 45,
      ac: true,
      img: 'https://anttravels.com/images/buses/volvo-45.jpg',
      fallback: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/45-seater-volvo-bus-coach-rental-hire-on-rent-in-delhi-for-outstation-tour',
      badge: 'Premium',
      desc: 'Full-size luxury coach for large groups',
    },
    {
      name: 'Volvo Bus with Washroom',
      seats: 38,
      ac: true,
      img: 'https://anttravels.com/images/buses/volvo-washroom.jpg',
      fallback: 'https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/38-seater-volvo-bus-hire-on-rent-in-delhi-NCR',
      badge: 'Ultra Luxury',
      desc: 'Long distance tours in supreme comfort',
    },
    {
      name: '45 Seater Bharat Benz',
      seats: 45,
      ac: true,
      img: 'https://anttravels.com/images/buses/bharat-benz.jpg',
      fallback: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop',
      href: 'https://anttravels.com/bharat-benz-bus-hire-on-rent-in-delhi-for-outstation-tour',
      badge: 'Executive',
      desc: 'Premium coach for long outstation trips',
    },
  ],
}

const tabs = [
  { key: 'cars', label: '🚗 Cars', count: fleetData.cars.length },
  { key: 'travellers', label: '🚐 Travellers', count: fleetData.travellers.length },
  { key: 'buses', label: '🚌 Buses & Coaches', count: fleetData.buses.length },
]

function VehicleCard({ vehicle }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="vehicle-card animate-on-scroll">
      <div className="vehicle-card-img">
        <img
          src={imgError ? vehicle.fallback : vehicle.img}
          alt={vehicle.name}
          loading="lazy"
          onError={() => setImgError(true)}
        />
        <span className="vehicle-badge">{vehicle.badge}</span>
      </div>
      <div className="vehicle-card-body">
        <h3 className="vehicle-name">{vehicle.name}</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--clr-text-muted)', marginBottom: 'var(--sp-3)' }}>
          {vehicle.desc}
        </p>
        <div className="vehicle-meta">
          <span className="vehicle-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
            </svg>
            {vehicle.seats} Seats
          </span>
          {vehicle.ac && (
            <span className="vehicle-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 2v4M16 2v4M12 2v4M8 18v4M16 18v4M12 18v4M2 8h4M2 16h4M2 12h4M18 8h4M18 16h4M18 12h4M12 12m-3 0a3 3 0 106 0 3 3 0 00-6 0"/>
              </svg>
              AC
            </span>
          )}
        </div>
        <div className="vehicle-card-footer">
          <div>
            <div className="vehicle-price-label">Starting from</div>
            <div className="vehicle-price">On Request</div>
          </div>
          <a href={vehicle.href} target="_blank" rel="noreferrer" className="vehicle-book-btn">
            Book Now
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Fleet() {
  const [activeTab, setActiveTab] = useState('cars')

  return (
    <section className="fleet-section" id="fleet">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-eyebrow">Our Fleet</span>
          <h2 className="section-title">Premium Vehicles for Every Journey</h2>
          <p className="section-subtitle">
            From solo trips to large group tours — we have the perfect vehicle.
            All our vehicles are regularly maintained, AC-equipped and driven by experienced professionals.
          </p>
        </div>

        {/* Tabs */}
        <div className="fleet-tabs">
          {tabs.map(tab => (
            <button
              key={tab.key}
              className={`fleet-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
              <span style={{
                background: activeTab === tab.key ? 'rgba(255,255,255,0.25)' : 'var(--clr-gray-200)',
                borderRadius: '999px',
                padding: '1px 8px',
                fontSize: '0.72rem',
                fontWeight: 700,
              }}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Vehicle Grid */}
        {tabs.map(tab => (
          <div key={tab.key} className={`fleet-content ${activeTab === tab.key ? 'active' : ''}`}>
            <div className="fleet-grid">
              {fleetData[tab.key].map((v, i) => (
                <VehicleCard key={i} vehicle={v} />
              ))}
            </div>
          </div>
        ))}

        <div style={{ textAlign: 'center', marginTop: 'var(--sp-10)' }}>
          <a href="https://anttravels.com/booknowenq.aspx" target="_blank" rel="noreferrer" className="btn btn-outline btn-lg">
            View All Vehicles & Get Quote
          </a>
        </div>
      </div>
    </section>
  )
}
