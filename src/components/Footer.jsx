const footerData = {
  brand: {
    name: 'ANT Travels',
    tagline: 'Best Transport Operator in NCR',
    desc: 'Your trusted travel partner since 2009. We provide premium car hire, bus hire, and traveller hire services across Delhi NCR and all India outstation tours.',
    socials: [
      { icon: 'f', label: 'Facebook', href: 'https://www.facebook.com/anttravels' },
      { icon: 'in', label: 'LinkedIn', href: '#' },
      { icon: 'yt', label: 'YouTube', href: '#' },
      { icon: 'ig', label: 'Instagram', href: '#' },
    ],
  },
  usefulLinks: [
    { label: 'About Us', href: 'https://anttravels.com/about_us.aspx' },
    { label: 'Photo Gallery', href: 'https://anttravels.com/photogallery.aspx' },
    { label: 'Distance Chart', href: 'https://anttravels.com/Distance-Chart.aspx' },
    { label: 'Travel Tips', href: 'https://anttravels.com/Travells-Tips.aspx' },
    { label: 'Wedding Transport', href: 'https://anttravels.com/book-wedding-transport.aspx' },
    { label: 'Blog', href: 'http://blog.anttravels.com/' },
    { label: 'Online Payment', href: 'https://anttravels.com/OnlinePayment/online-payment.aspx' },
  ],
  bookCar: [
    { label: 'Swift Dzire', href: 'http://anttravels.com/swift-dzire-car-hire-on-rent-in-delhi' },
    { label: 'Toyota Innova', href: 'http://anttravels.com/toyota-innova-car-hire-on-rent-in-delhi' },
    { label: 'Innova Crysta', href: 'http://anttravels.com/toyota-innova-crysta-car-hire-on-rent-local-outstation-in-delhi-ncr' },
    { label: 'Honda City', href: 'http://anttravels.com/honda-city-car-hire-on-rent-in-delhi' },
    { label: 'Toyota Fortuner', href: 'http://anttravels.com/toyota-fortuner-car-hire-on-rent-in-delhi' },
    { label: 'Taxi in Noida', href: 'https://anttravels.com/taxi-service-in-noida' },
  ],
  legal: [
    { label: 'Terms & Conditions', href: 'https://anttravels.com/terms-conditions.aspx' },
    { label: 'Privacy Policy', href: 'https://anttravels.com/privacy-policy.aspx' },
    { label: 'Cancellation & Refund', href: 'https://anttravels.com/cancellation-refund.aspx' },
    { label: 'Disclaimer', href: 'https://anttravels.com/Disclaimer.aspx' },
    { label: 'Bank Details', href: 'https://anttravels.com/payments.aspx' },
    { label: 'Send Feedback', href: 'https://anttravels.com/feed-back.aspx' },
  ],
}

const SocialIcon = ({ icon }) => {
  const icons = {
    f:  'Facebook',
    in: 'in',
    yt: '▶',
    ig: '📷',
  }
  return <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{icons[icon] || icon}</span>
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="https://anttravels.com/images/logo.png"
                alt="ANT Travels"
                onError={e => { e.target.style.display = 'none' }}
              />
              <div>
                <div className="footer-logo-name">{footerData.brand.name}</div>
                <div className="footer-logo-tagline">{footerData.brand.tagline}</div>
              </div>
            </div>
            <p className="footer-desc">{footerData.brand.desc}</p>

            {/* Contact Quick */}
            <div style={{ marginBottom: 'var(--sp-5)' }}>
              <div className="footer-contact-item">
                <div className="footer-contact-icon">📞</div>
                <div>
                  <a href="tel:+919810468001" style={{ color: 'rgba(255,255,255,0.7)', display: 'block' }}>
                    +91 98104 68001
                  </a>
                  <a href="tel:+919899828001" style={{ color: 'rgba(255,255,255,0.7)', display: 'block' }}>
                    +91 98998 28001
                  </a>
                </div>
              </div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon">✉️</div>
                <a href="mailto:info@anttravels.com" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  info@anttravels.com
                </a>
              </div>
            </div>

            <div className="footer-socials">
              {footerData.brand.socials.map((s, i) => (
                <a key={i} href={s.href} className="footer-social" aria-label={s.label} target="_blank" rel="noreferrer">
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {footerData.usefulLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="footer-link" target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Book a Car */}
          <div>
            <h4 className="footer-col-title">Book a Car</h4>
            <ul className="footer-links">
              {footerData.bookCar.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="footer-link" target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="footer-col-title">Policies</h4>
            <ul className="footer-links">
              {footerData.legal.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="footer-link" target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-bottom-text">
            © {new Date().getFullYear()} ANT Travels. All rights reserved. | Best Tourist Transport Operator in Delhi NCR
          </p>
          <div className="footer-bottom-links">
            <a href="https://anttravels.com/terms-conditions.aspx" className="footer-bottom-link" target="_blank" rel="noreferrer">
              Terms
            </a>
            <a href="https://anttravels.com/privacy-policy.aspx" className="footer-bottom-link" target="_blank" rel="noreferrer">
              Privacy
            </a>
            <a href="https://anttravels.com/Contactus.aspx" className="footer-bottom-link" target="_blank" rel="noreferrer">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
