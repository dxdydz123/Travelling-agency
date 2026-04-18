const services = [
  {
    icon: '🛡️',
    title: 'Safe & Reliable',
    desc: 'All our drivers are verified, experienced, and trained. Vehicles are GPS-tracked and regularly serviced for your peace of mind.',
  },
  {
    icon: '💎',
    title: 'Premium Fleet',
    desc: 'Choose from well-maintained AC cars, luxury travellers, and Volvo coaches — each offering supreme comfort for your journey.',
  },
  {
    icon: '🕐',
    title: '24/7 Availability',
    desc: 'Round-the-clock customer support and vehicle availability. Early morning departures and late-night arrivals — we are always there.',
  },
  {
    icon: '💰',
    title: 'Transparent Pricing',
    desc: 'No hidden charges. Get upfront quotes with all-inclusive pricing. Pay securely online or cash — your choice.',
  },
  {
    icon: '🗺️',
    title: 'Pan-India Routes',
    desc: 'From local Delhi sightseeing to Char Dham Yatra — we service hundreds of destinations across India.',
  },
  {
    icon: '🏆',
    title: '15+ Years Experience',
    desc: 'Trusted since over a decade. Hundreds of corporates, families, and pilgrims rely on ANT Travels for every journey.',
  },
  {
    icon: '🎊',
    title: 'Wedding Transport',
    desc: 'Luxury car hire and bus hire for wedding events. Decorated vehicles and professional service for your special day.',
  },
  {
    icon: '🏢',
    title: 'Corporate Travel',
    desc: 'Seamless corporate travel solutions with monthly billing, dedicated account managers, and priority booking for businesses.',
  },
]

export default function WhyUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">Travel Smarter with ANT Travels</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>
            We go beyond just transport. Every trip with ANT Travels is a promise of safety,
            comfort, and professionalism — from booking to drop-off.
          </p>
        </div>

        <div className="why-grid">
          {services.map((s, i) => (
            <div key={i} className={`why-card animate-on-scroll delay-${(i % 5) + 1}`}>
              <div className="why-icon">{s.icon}</div>
              <h3 className="why-card-title">{s.title}</h3>
              <p className="why-card-text">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--sp-10)',
          flexWrap: 'wrap',
          marginTop: 'var(--sp-12)',
          paddingTop: 'var(--sp-10)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          position: 'relative',
          zIndex: 1,
        }}>
          {[
            { icon: '✅', text: 'GST Compliant' },
            { icon: '🔒', text: 'Secure Payments' },
            { icon: '📋', text: 'All Permits Valid' },
            { icon: '🌟', text: 'ISO Certified Service' },
          ].map(badge => (
            <div key={badge.text} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--sp-3)',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.9rem',
              fontWeight: 600,
            }}>
              <span style={{ fontSize: '1.2rem' }}>{badge.icon}</span>
              {badge.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
