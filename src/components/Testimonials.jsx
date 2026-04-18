import { useState } from 'react'

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Corporate Client, Noida',
    initial: 'R',
    stars: 5,
    text: 'Used ANT Travels for our entire corporate team outing to Jim Corbett. The 17-seater traveller was immaculate, driver was extremely professional and punctual. Will definitely book again!',
    color: '#1a3a6e',
  },
  {
    name: 'Priya & Family',
    role: 'Family Tour, Delhi',
    initial: 'P',
    stars: 5,
    text: 'Booked an Innova Crysta for our Haridwar trip. The driver was knowledgeable and made excellent suggestions. The vehicle was clean and AC was perfect. 10/10 experience!',
    color: '#d96b10',
  },
  {
    name: 'Sunita Gupta',
    role: 'Pilgrimage Tour, Ghaziabad',
    initial: 'S',
    stars: 5,
    text: 'Our Char Dham Yatra with ANT Travels was absolutely wonderful. The Volvo bus was luxurious, food breaks were planned well, and the whole team was so caring and helpful.',
    color: '#2056a8',
  },
  {
    name: 'Amit Verma',
    role: 'Wedding Client, Faridabad',
    initial: 'A',
    stars: 5,
    text: 'Hired 3 luxury cars and a mini bus for my sister\'s wedding. Decorated on time, drivers were in formals, no delays at all. Truly an exceptional service that made our day stress-free!',
    color: '#1a3a6e',
  },
  {
    name: 'Deepak Malhotra',
    role: 'Tour Group, Gurgaon',
    initial: 'D',
    stars: 5,
    text: 'Organized a group tour to Jaipur for 40 people. ANT Travels provided a spotless 45-seater Volvo coach with an experienced guide. Zero hassle, excellent value for money!',
    color: '#d96b10',
  },
  {
    name: 'Meera Singh',
    role: 'Travel Blogger, Delhi',
    initial: 'M',
    stars: 5,
    text: 'I\'ve used many transport services across India, but ANT Travels stands out for their punctuality and professionalism. The Swift Dzire hire for my Delhi Agra trip was seamless!',
    color: '#2056a8',
  },
]

function StarIcon({ filled = true }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  )
}

export default function Testimonials() {
  const [activeGroup, setActiveGroup] = useState(0)
  const groups = [
    testimonials.slice(0, 3),
    testimonials.slice(3, 6),
  ]
  const current = groups[activeGroup]

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">What Our Travellers Say</h2>
          <p className="section-subtitle">
            Over 10,000 happy customers trust ANT Travels for their most important journeys.
            Here's what some of them have shared.
          </p>
        </div>

        <div style={{ overflow: 'hidden' }}>
          <div
            className="testimonials-track"
            style={{
              transform: `translateX(${activeGroup * -100}%)`,
              width: `${groups.length * 100}%`,
            }}
          >
            {groups.map((group, gi) => (
              <div
                key={gi}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 'var(--sp-5)',
                  width: `${100 / groups.length}%`,
                  flexShrink: 0,
                }}
              >
                {group.map((t, i) => (
                  <div key={i} className="testimonial-card animate-on-scroll">
                    <div className="testimonial-stars" style={{ color: '#f5c842' }}>
                      {Array.from({ length: t.stars }).map((_, j) => <StarIcon key={j} />)}
                    </div>
                    <p className="testimonial-text">"{t.text}"</p>
                    <div className="testimonial-author">
                      <div
                        className="testimonial-avatar"
                        style={{ background: `linear-gradient(135deg, ${t.color}, #f47c20)` }}
                      >
                        {t.initial}
                      </div>
                      <div>
                        <div className="testimonial-name">{t.name}</div>
                        <div className="testimonial-role">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-controls">
          <button
            className="testi-nav"
            onClick={() => setActiveGroup(g => Math.max(0, g - 1))}
            aria-label="Previous testimonials"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <div className="testi-dots">
            {groups.map((_, i) => (
              <button
                key={i}
                className={`testi-dot ${activeGroup === i ? 'active' : ''}`}
                onClick={() => setActiveGroup(i)}
                aria-label={`Go to testimonial group ${i + 1}`}
              />
            ))}
          </div>
          <button
            className="testi-nav"
            onClick={() => setActiveGroup(g => Math.min(groups.length - 1, g + 1))}
            aria-label="Next testimonials"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>

        {/* Overall Rating */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--sp-4)',
          marginTop: 'var(--sp-10)',
          padding: 'var(--sp-6)',
          background: 'var(--clr-off-white)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--clr-gray-200)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--clr-navy)', lineHeight: 1 }}>4.9</div>
            <div style={{ color: '#f5c842', display: 'flex', gap: 2, justifyContent: 'center', margin: '4px 0' }}>
              {[1,2,3,4,5].map(i => <StarIcon key={i} />)}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)' }}>Average Rating</div>
          </div>
          <div style={{ width: 1, height: 60, background: 'var(--clr-gray-200)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--clr-orange)', lineHeight: 1 }}>10,000+</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)', marginTop: 4 }}>Happy Travellers</div>
          </div>
          <div style={{ width: 1, height: 60, background: 'var(--clr-gray-200)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--clr-blue)', lineHeight: 1 }}>15+</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)', marginTop: 4 }}>Years of Service</div>
          </div>
        </div>
      </div>
    </section>
  )
}
