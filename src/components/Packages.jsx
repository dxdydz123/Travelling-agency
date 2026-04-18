import { useRef, useState } from 'react'

const packages = [
  {
    name: 'Same Day Agra Taj Mahal Tour',
    destination: 'Agra',
    duration: '1 Day',
    vehicle: 'Car / Traveller',
    seats: '4–17 Pax',
    badge: 'popular',
    rating: 4.9,
    reviews: 312,
    img: 'https://anttravels.com/images/packages/agra-tour.jpg',
    fallback: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=700&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/agra-taj-mahal-tour-from-delhi-noida',
    features: ['Taj Mahal', 'Agra Fort', 'AC Vehicle', 'Expert Driver'],
  },
  {
    name: 'Haridwar & Rishikesh Package',
    destination: 'Uttarakhand',
    duration: '2 Days',
    vehicle: 'Car / Bus',
    seats: '4–45 Pax',
    badge: 'premium',
    rating: 4.8,
    reviews: 241,
    img: 'https://anttravels.com/images/packages/haridwar-tour.jpg',
    fallback: 'https://images.unsplash.com/photo-1591018653036-76e68a2c6b2f?w=700&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/car-hire-haridwar-rishikesh-tour-from-delhi-noida',
    features: ['Ganga Aarti', 'River Rafting', 'Temples Tour', 'Comfortable Coach'],
  },
  {
    name: 'Jaipur Golden Triangle Tour',
    destination: 'Jaipur',
    duration: '2 Days',
    vehicle: 'Car / Coach',
    seats: '4–45 Pax',
    badge: 'popular',
    rating: 4.8,
    reviews: 198,
    img: 'https://anttravels.com/images/packages/jaipur-tour.jpg',
    fallback: 'https://images.unsplash.com/photo-1477587458883-47145ed12be4?w=700&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/jaipur-tour-from-delhi-noida',
    features: ['Amber Fort', 'City Palace', 'Hawa Mahal', 'Local Cuisine'],
  },
  {
    name: 'Jim Corbett Wildlife Safari',
    destination: 'Uttarakhand',
    duration: '2 Days',
    vehicle: 'Car / Traveller',
    seats: '4–17 Pax',
    badge: 'premium',
    rating: 4.7,
    reviews: 156,
    img: 'https://anttravels.com/images/packages/corbett-tour.jpg',
    fallback: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=700&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/jim-corbett-tour-from-delhi-noida',
    features: ['Jungle Safari', 'Bird Watching', 'Resort Stay', 'Eco Tourism'],
  },
  {
    name: 'Chalo Ayodhya Bus Tour',
    destination: 'Ayodhya',
    duration: '2 Days',
    vehicle: 'Volvo Bus',
    seats: '20–45 Pax',
    badge: 'popular',
    rating: 4.9,
    reviews: 428,
    img: 'https://anttravels.com/images/packages/ayodhya-tour.jpg',
    fallback: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=700&auto=format&fit=crop',
    href: 'https://anttravels.com/bus-hire/chalo-ayodhya-new-delhi-to-ayodhya-bus',
    features: ['Ram Mandir', 'Sarayu Ghat', 'Pilgrimage Tour', 'Luxury Bus'],
  },
  {
    name: 'Char Dham Yatra 2026',
    destination: 'Uttarakhand',
    duration: '10–12 Days',
    vehicle: 'Luxury Bus',
    seats: '12–45 Pax',
    badge: 'premium',
    rating: 4.9,
    reviews: 284,
    img: 'https://anttravels.com/images/packages/chardham-tour.jpg',
    fallback: 'https://images.unsplash.com/photo-1572727532784-d1a9c5e48b28?w=700&auto=format&fit=crop',
    href: 'https://anttravels.com/taxi-car-hire-rental-for-char-dham-yatra-from-delhi-noida',
    features: ['4 Sacred Dhams', 'Kedarnath', 'Badrinath', 'Luxury Travel'],
  },
]

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  )
}

export default function Packages() {
  const trackRef = useRef(null)
  const [imgErrors, setImgErrors] = useState({})

  const scroll = (dir) => {
    if (!trackRef.current) return
    const amount = 340
    trackRef.current.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  return (
    <section className="packages-section" id="packages">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-eyebrow">Travel Packages</span>
          <h2 className="section-title">Handpicked Tour Packages</h2>
          <p className="section-subtitle">
            Carefully curated packages with premium transport, expert planning, and memorable experiences
            — from day trips to multi-day pilgrimage tours.
          </p>
        </div>
      </div>

      <div className="packages-scroll-area">
        <div className="packages-track" ref={trackRef}>
          {/* Leading spacer */}
          <div style={{ flexShrink: 0, width: 'calc((100vw - 1280px) / 2)', minWidth: '24px' }} />

          {packages.map((pkg, i) => (
            <div key={i} className="package-card">
              <div className="package-img">
                <img
                  src={imgErrors[i] ? pkg.fallback : pkg.img}
                  alt={pkg.name}
                  loading="lazy"
                  onError={() => setImgErrors(prev => ({ ...prev, [i]: true }))}
                />
                <div className="package-img-overlay">
                  <span className={`package-badge ${pkg.badge}`}>
                    {pkg.badge === 'popular' ? '🔥 Popular' : '💎 Premium'}
                  </span>
                  <span className="package-rating">
                    <StarIcon /> {pkg.rating} ({pkg.reviews})
                  </span>
                </div>
              </div>

              <div className="package-body">
                <div className="package-dest">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  {pkg.destination} • {pkg.duration}
                </div>
                <h3 className="package-name">{pkg.name}</h3>
                <div className="package-features">
                  {pkg.features.map(f => (
                    <span key={f} className="package-feature">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {f}
                    </span>
                  ))}
                </div>
                <div className="package-footer">
                  <div className="package-price-wrap">
                    <span className="package-price-label">
                      {pkg.vehicle} · {pkg.seats}
                    </span>
                    <span className="package-price">Get Quote</span>
                  </div>
                  <a
                    href={pkg.href}
                    target="_blank"
                    rel="noreferrer"
                    className="package-book-btn"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* Trailing spacer */}
          <div style={{ flexShrink: 0, width: 'calc((100vw - 1280px) / 2)', minWidth: '24px' }} />
        </div>

        <div className="packages-nav">
          <button className="pkg-nav-btn" onClick={() => scroll(-1)} aria-label="Scroll left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button className="pkg-nav-btn" onClick={() => scroll(1)} aria-label="Scroll right">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
