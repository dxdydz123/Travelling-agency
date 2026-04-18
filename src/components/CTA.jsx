export default function CTA() {
  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-inner">
          <div className="cta-icon">🚀</div>

          <h2 className="cta-title">
            Ready to Plan Your<br />
            <span>Perfect Journey?</span>
          </h2>

          <p className="cta-subtitle">
            Get a free, no-obligation quote in minutes. Whether it's a corporate trip,
            a family pilgrimage, a wedding procession, or a weekend getaway —
            ANT Travels has the perfect vehicle and package for you.
          </p>

          <div className="cta-btns">
            <a
              href="https://anttravels.com/booknowenq.aspx"
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              Send Free Enquiry
            </a>
            <a href="https://www.ebookmyseat.in/" className="btn btn-secondary btn-lg" target="_blank" rel="noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Book Bus Ticket Online
            </a>
          </div>

          {/* Contact Cards */}
          <div className="cta-contact-cards">
            <div className="cta-contact-card">
              <div className="cta-contact-label">📞 Call / WhatsApp</div>
              <a href="tel:+919810468001" className="cta-contact-value" style={{ display: 'block' }}>
                +91 98104 68001
              </a>
              <a href="tel:+919899828001" className="cta-contact-value" style={{ display: 'block', marginTop: 4 }}>
                +91 98998 28001
              </a>
            </div>
            <div className="cta-contact-card">
              <div className="cta-contact-label">✉️ Email Us</div>
              <a href="mailto:info@anttravels.com" className="cta-contact-value">
                info@anttravels.com
              </a>
            </div>
            <div className="cta-contact-card">
              <div className="cta-contact-label">🏢 Office</div>
              <div className="cta-contact-value" style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>
                Noida, Delhi NCR<br />India
              </div>
            </div>
            <div className="cta-contact-card">
              <div className="cta-contact-label">⏰ Available</div>
              <div className="cta-contact-value">24 × 7 × 365</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
