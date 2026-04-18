import { useState } from 'react'

const destinations = [
  {
    name: 'Agra & Taj Mahal',
    tag: 'Heritage',
    distance: '200 km from Delhi',
    img: 'https://anttravels.com/images/destination/agra.jpg',
    fallback: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/agra-taj-mahal-tour-from-delhi-noida',
  },
  {
    name: 'Haridwar & Rishikesh',
    tag: 'Spiritual',
    distance: '230 km from Delhi',
    img: 'https://anttravels.com/images/destination/haridwar.jpg',
    fallback: 'https://images.unsplash.com/photo-1591018653036-76e68a2c6b2f?w=800&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/car-hire-haridwar-rishikesh-tour-from-delhi-noida',
  },
  {
    name: 'Jaipur — The Pink City',
    tag: 'Royal',
    distance: '280 km from Delhi',
    img: 'https://anttravels.com/images/destination/jaipur.jpg',
    fallback: 'https://images.unsplash.com/photo-1477587458883-47145ed12be4?w=800&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/jaipur-tour-from-delhi-noida',
  },
  {
    name: 'Jim Corbett National Park',
    tag: 'Wildlife',
    distance: '260 km from Delhi',
    img: 'https://anttravels.com/images/destination/jim-corbett.jpg',
    fallback: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/jim-corbett-tour-from-delhi-noida',
  },
  {
    name: 'Ayodhya',
    tag: 'Pilgrimage',
    distance: '640 km from Delhi',
    img: 'https://anttravels.com/images/destination/ayodhya.jpg',
    fallback: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&auto=format&fit=crop',
    href: 'https://anttravels.com/bus-hire/chalo-ayodhya-new-delhi-to-ayodhya-bus',
  },
  {
    name: 'Delhi Sightseeing',
    tag: 'City Tour',
    distance: 'Within Delhi',
    img: 'https://anttravels.com/images/destination/delhi.jpg',
    fallback: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&auto=format&fit=crop',
    href: 'https://anttravels.com/car-hire/same-day-luxury-car-hire-rental-for-delhi-tour',
  },
]

function DestCard({ dest, className }) {
  const [imgError, setImgError] = useState(false)

  return (
    <a
      href={dest.href}
      target="_blank"
      rel="noreferrer"
      className={`dest-card ${className || ''}`}
    >
      <img
        src={imgError ? dest.fallback : dest.img}
        alt={dest.name}
        loading="lazy"
        onError={() => setImgError(true)}
      />
      <div className="dest-card-overlay" />
      <div className="dest-card-content">
        <h3 className="dest-name">{dest.name}</h3>
        <div className="dest-meta">
          <span className="dest-tag">📍 {dest.tag}</span>
          <span className="dest-dist">{dest.distance}</span>
        </div>
        <span className="dest-explore">
          Explore Route
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </a>
  )
}

export default function Destinations() {
  return (
    <section className="destinations" id="destinations">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-eyebrow">Popular Routes</span>
          <h2 className="section-title">Explore Top Destinations</h2>
          <p className="section-subtitle">
            From spiritual pilgrimages and royal forts to wildlife safaris and mountain retreats —
            we take you there in comfort and style.
          </p>
        </div>

        {/* Large Featured Grid */}
        <div className="destinations-grid animate-on-scroll">
          <DestCard dest={destinations[0]} />
          <DestCard dest={destinations[1]} />
          <DestCard dest={destinations[2]} />
          <DestCard dest={destinations[3]} />
        </div>

        {/* 3-column row */}
        <div className="dest-card-row animate-on-scroll" style={{ marginTop: 'var(--sp-4)' }}>
          {destinations.slice(4).map((dest, i) => (
            <DestCard key={i} dest={dest} style={{ height: '240px' }} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'var(--sp-10)' }}>
          <a
            href="https://anttravels.com/booknowenq.aspx"
            className="btn btn-primary btn-lg"
            target="_blank"
            rel="noreferrer"
          >
            Plan Your Tour — Get Free Quote
          </a>
        </div>
      </div>
    </section>
  )
}
