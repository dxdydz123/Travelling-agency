import { useState, useEffect } from 'react'

const slides = [
  {
    img: 'https://anttravels.com/images/slidshow/slide-1.jpg',
    fallback: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1600&auto=format&fit=crop',
  },
  {
    img: 'https://anttravels.com/images/slidshow/slide-2.jpg',
    fallback: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&auto=format&fit=crop',
  },
  {
    img: 'https://anttravels.com/images/slidshow/slide-3.jpg',
    fallback: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&auto=format&fit=crop',
  },
  {
    img: 'https://anttravels.com/images/slidshow/slide-4.jpg',
    fallback: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&auto=format&fit=crop',
  },
]

const vehicleTypes = [
  { value: 'car', label: 'Car' },
  { value: 'traveller', label: 'Traveller' },
  { value: 'bus', label: 'Bus / Coach' },
]

const destinations = [
  'Agra / Taj Mahal', 'Jaipur', 'Haridwar / Rishikesh',
  'Jim Corbett', 'Ayodhya', 'Shimla / Manali', 'Char Dham',
  'Delhi Sightseeing', 'Nainital', 'Sonipat Chokhi Dhani',
]

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [imgErrors, setImgErrors] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(s => (s + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handleImgError = (idx) => {
    setImgErrors(prev => ({ ...prev, [idx]: true }))
  }

  return (
    <section className="hero" id="hero">
      {/* Slideshow */}
      <div className="hero-slideshow">
        {slides.map((slide, i) => (
          <div key={i} className={`hero-slide ${activeSlide === i ? 'active' : ''}`}>
            <img
              src={imgErrors[i] ? slide.fallback : slide.img}
              alt={`ANT Travels banner ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              onError={() => handleImgError(i)}
            />
          </div>
        ))}
      </div>
      <div className="hero-overlay" />

      {/* Content */}
      <div className="container">
        <div className="hero-content">
          <div className="hero-eyebrow">
            ✦ Best Tourist Transport Operator in Delhi NCR
          </div>

          <h1 className="hero-title">
            Your Journey, <br />
            <span>Our Passion</span>
          </h1>

          <p className="hero-tagline">
            "Light is faster, but we are safer."
          </p>

          <p className="hero-subtitle">
            Premium car hire, deluxe bus hire & luxury traveller hire from Noida &amp; Delhi NCR.
            Outstation tours, corporate travel, pilgrimages &amp; weddings — handled with care.
          </p>

          <div className="hero-btns">
            <a
              href="https://anttravels.com/booknowenq.aspx"
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              Book Now — Free Enquiry
            </a>
            <a href="tel:+919810468001" className="btn btn-secondary btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              Call Us Now
            </a>
          </div>

          {/* Search Widget */}
          <div className="hero-search">
            <p className="hero-search-title">🔍 Quick Search — Find Your Vehicle</p>
            <div className="hero-search-form">
              <div className="search-field">
                <label htmlFor="vehicle-type">Vehicle Type</label>
                <select id="vehicle-type" defaultValue="">
                  <option value="" disabled>Select vehicle</option>
                  {vehicleTypes.map(v => (
                    <option key={v.value} value={v.value}>{v.label}</option>
                  ))}
                </select>
              </div>
              <div className="search-field">
                <label htmlFor="destination">Destination</label>
                <select id="destination" defaultValue="">
                  <option value="" disabled>Choose destination</option>
                  {destinations.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="search-field">
                <label htmlFor="travel-date">Travel Date</label>
                <input
                  type="date"
                  id="travel-date"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <a
                href="https://anttravels.com/booknowenq.aspx"
                target="_blank"
                rel="noreferrer"
                className="search-submit"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                Search
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${activeSlide === i ? 'active' : ''}`}
            onClick={() => setActiveSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Stats Bar */}
      <div className="hero-stats">
        <div className="hero-stats-inner">
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '50+', label: 'Fleet Vehicles' },
            { value: '10,000+', label: 'Happy Travellers' },
            { value: '24/7', label: 'Customer Support' },
          ].map(stat => (
            <div key={stat.label} className="hero-stat">
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
