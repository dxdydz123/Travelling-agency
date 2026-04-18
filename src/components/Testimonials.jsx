import { useCallback, useEffect, useRef, useState } from "react"

const testimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Corporate Client, Noida',
    initial: 'R',
    stars: 5,
    text: 'Used ANT Travels for our entire corporate team outing to Jim Corbett. The 17-seater traveller was immaculate, driver was extremely professional and punctual. Will definitely book again!',
    color: '#1a3a6e',
  },
  {
    id: 2,
    name: 'Priya & Family',
    role: 'Family Tour, Delhi',
    initial: 'P',
    stars: 5,
    text: 'Booked an Innova Crysta for our Haridwar trip. The driver was knowledgeable and made excellent suggestions. The vehicle was clean and AC was perfect. 10/10 experience!',
    color: '#d96b10',
  },
  {
    id: 3,
    name: 'Sunita Gupta',
    role: 'Pilgrimage Tour, Ghaziabad',
    initial: 'S',
    stars: 5,
    text: 'Our Char Dham Yatra with ANT Travels was absolutely wonderful. The Volvo bus was luxurious, food breaks were planned well, and the whole team was so caring and helpful.',
    color: '#2056a8',
  },
  {
    id: 4,
    name: 'Amit Verma',
    role: 'Wedding Client, Faridabad',
    initial: 'A',
    stars: 5,
    text: 'Hired 3 luxury cars and a mini bus for my sister\'s wedding. Decorated on time, drivers were in formals, no delays at all. Truly an exceptional service that made our day stress-free!',
    color: '#1a3a6e',
  },
  {
    id: 5,
    name: 'Deepak Malhotra',
    role: 'Tour Group, Gurgaon',
    initial: 'D',
    stars: 5,
    text: 'Organized a group tour to Jaipur for 40 people. ANT Travels provided a spotless 45-seater Volvo coach with an experienced guide. Zero hassle, excellent value for money!',
    color: '#d96b10',
  },
  {
    id: 6,
    name: 'Meera Singh',
    role: 'Travel Blogger, Delhi',
    initial: 'M',
    stars: 5,
    text: 'I\'ve used many transport services across India, but ANT Travels stands out for their punctuality and professionalism. The Swift Dzire hire for my Delhi Agra trip was seamless!',
    color: '#2056a8',
  },
]

function getCardsPerView() {
  if (typeof window === "undefined") return 3
  if (window.innerWidth <= 640) return 1
  if (window.innerWidth <= 1024) return 2
  return 3
}

const StarIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
)

const VerifiedBadge = () => (
  <span className="testimonial-verified">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
    Verified Trip
  </span>
)

const AUTO_PLAY_MS = 5000

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView())
  const [isDragging, setIsDragging] = useState(false)
  const [progress, setProgress] = useState(0)

  const trackRef = useRef(null)
  const dragStartX = useRef(0)
  const dragCurrentX = useRef(0)
  const autoTimer = useRef(null)
  const progressTimer = useRef(null)

  const maxIndex = testimonials.length - cardsPerView
  const clamp = (n) => Math.max(0, Math.min(n, maxIndex))

  useEffect(() => {
    const onResize = () => {
      const cpv = getCardsPerView()
      setCardsPerView(cpv)
      setIndex((i) => Math.min(i, testimonials.length - cpv))
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const resetAutoPlay = useCallback(() => {
    clearInterval(autoTimer.current)
    clearInterval(progressTimer.current)
    setProgress(0)

    progressTimer.current = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1))
    }, AUTO_PLAY_MS / 100)

    autoTimer.current = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1))
      setProgress(0)
    }, AUTO_PLAY_MS)
  }, [maxIndex])

  useEffect(() => {
    resetAutoPlay()
    return () => {
      clearInterval(autoTimer.current)
      clearInterval(progressTimer.current)
    }
  }, [resetAutoPlay])

  const goTo = (n) => {
    setIndex(clamp(n))
    resetAutoPlay()
  }

  const prev = () => goTo(index - 1)
  const next = () => goTo(index + 1)

  const onPointerDown = (e) => {
    dragStartX.current = e.clientX
    dragCurrentX.current = e.clientX
    setIsDragging(true)
  }

  const onPointerMove = (e) => {
    if (!isDragging) return
    dragCurrentX.current = e.clientX
  }

  const onPointerUp = () => {
    if (!isDragging) return
    setIsDragging(false)
    const delta = dragCurrentX.current - dragStartX.current
    if (Math.abs(delta) > 50) {
      if (delta < 0) next()
      else prev()
    }
  }

  const cardWidth = trackRef.current?.children[0]?.getBoundingClientRect().width || 0
  const gap = 24 // matching var(--sp-6) or as per flex gap
  const translateX = -(index * (cardWidth + 24))

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials-header animate-on-scroll">
          <span className="testimonials-eyebrow">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px', marginTop: '-2px' }}>
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            CUSTOMER STORIES
          </span>
          <h2 className="testimonials-title">
            Trusted by travellers who <br />
            <span>expect the best</span>
          </h2>
          <p className="testimonials-subtitle">
            Don't take our word for it — hear directly from the people who have transformed their journeys with our premium fleet.
          </p>
        </div>

        <div className="testimonials-viewport">
          <div
            ref={trackRef}
            className={`testimonials-track ${isDragging ? "is-dragging" : ""}`}
            style={{ 
              transform: `translateX(${translateX}px)`,
              gap: '24px' 
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
          >
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} filled={i < t.stars} />
                  ))}
                </div>

                <p className="testimonial-text">"{t.text}"</p>

                <div className="testimonial-author">
                  <div
                    className="testimonial-avatar"
                    style={{ background: `linear-gradient(135deg, ${t.color}, var(--clr-orange))` }}
                  >
                    {t.initial}
                  </div>

                  <div className="testimonial-info">
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                    <VerifiedBadge />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-controls">
          <button 
            className="testi-nav" 
            onClick={prev} 
            disabled={index === 0}
            aria-label="Previous testimonials"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>

          <div className="testi-dots">
            {Array.from({ length: testimonials.length - cardsPerView + 1 }).map((_, i) => (
              <button
                key={i}
                className={`testi-dot ${index === i ? "active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Go to group ${i + 1}`}
              />
            ))}
          </div>

          <button 
            className="testi-nav" 
            onClick={next} 
            disabled={index >= maxIndex}
            aria-label="Next testimonials"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>

          <div className="testi-progress">
            <div className="testi-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="testimonials-rating-strip animate-on-scroll">
          <div className="rating-stat">
            <div className="rating-stat-value">4.9/5</div>
            <div className="rating-stat-label">Google Rating</div>
          </div>
          <div className="rating-divider" />
          <div className="rating-stat">
            <div className="rating-stat-value">12k+</div>
            <div className="rating-stat-label">Happy Guests</div>
          </div>
          <div className="rating-divider" />
          <div className="rating-stat">
            <div className="rating-stat-value">15+</div>
            <div className="rating-stat-label">Years of Trust</div>
          </div>
          <div className="rating-divider" />
          <div className="rating-stat">
            <div className="rating-stat-value">24/7</div>
            <div className="rating-stat-label">Guest Support</div>
          </div>
        </div>
      </div>
    </section>
  )
}