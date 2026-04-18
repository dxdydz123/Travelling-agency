import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Home', href: '#' },
  {
    label: 'Bus Hire',
    href: '#',
    children: [
      { label: 'Bus Hire for Outstation', href: 'https://anttravels.com/bus-hire/outstation.aspx' },
      { label: 'Delhi to Agra', href: 'https://anttravels.com/bus-hire/delhi-to-agra-tourist-bus-rental-in-Noida' },
      { label: 'Delhi to Ayodhya', href: 'https://anttravels.com/bus-hire/chalo-ayodhya-new-delhi-to-ayodhya-bus' },
      { label: 'Delhi to Haridwar / Rishikesh', href: 'https://anttravels.com/bus-hire/bus-luxury-coach-hire-rental-for-haridwar-rishikesh-tour-from-delhi-noida' },
      { label: 'Delhi to Jaipur', href: 'https://anttravels.com/bus-hire/jaipur-tour-luxury-coach-volvo-from-delhi-noida' },
      { label: 'Delhi to Jim Corbett', href: 'https://anttravels.com/bus-hire/jim-corbett-tour-luxury-coach-volvo-from-delhi-noida' },
      { label: 'Delhi Sightseeing', href: 'https://anttravels.com/bus-hire/luxury-ac-coach-for-delhi-tour-on-rent' },
    ],
  },
  {
    label: 'Car Hire',
    href: '#',
    children: [
      { label: 'Car Hire for Outstation', href: 'https://anttravels.com/car-hire/for-outstation.aspx' },
      { label: 'Delhi Sightseeing Tour by Car', href: 'https://anttravels.com/car-hire/same-day-luxury-car-hire-rental-for-delhi-tour' },
      { label: 'Delhi to Agra Taj Mahal', href: 'https://anttravels.com/car-hire/agra-taj-mahal-tour-from-delhi-noida' },
      { label: 'Delhi to Haridwar / Rishikesh', href: 'https://anttravels.com/car-hire/car-hire-haridwar-rishikesh-tour-from-delhi-noida' },
      { label: 'Delhi to Jaipur', href: 'https://anttravels.com/car-hire/jaipur-tour-from-delhi-noida' },
      { label: 'Delhi to Jim Corbett / Nainital', href: 'https://anttravels.com/car-hire/jim-corbett-tour-from-delhi-noida' },
    ],
  },
  {
    label: 'Traveller Hire',
    href: '#',
    children: [
      { label: 'Traveller for Outstation', href: 'https://anttravels.com/traveller-hire/tempo-for-outstations.aspx' },
      { label: 'Delhi to Agra', href: 'https://anttravels.com/traveller-hire/tempo-hire-agra-taj-mahal-tour-from-delhi-noida' },
      { label: 'Delhi to Haridwar / Rishikesh', href: 'https://anttravels.com/traveller-hire/tempo-hire-haridwar-rishikesh-tour-from-delhi-noida' },
      { label: 'Delhi to Jaipur', href: 'https://anttravels.com/traveller-hire/tempo-hire-jaipur-tour-from-delhi-noida' },
      { label: 'Delhi to Jim Corbett', href: 'https://anttravels.com/traveller-hire/tempo-hire-jim-corbett-tour-from-delhi-noida' },
      { label: 'Delhi Sightseeing', href: 'https://anttravels.com/traveller-hire/luxury-tempo-hire-delhi-tour' },
    ],
  },
  { label: 'Gallery', href: 'https://anttravels.com/photogallery.aspx' },
  { label: 'Contact', href: 'https://anttravels.com/Contactus.aspx' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : 'transparent'}`}>
        <div className="container">
          <div className="navbar-inner">
            {/* Logo */}
            <a href="#" className="navbar-logo">
              <img
                src="https://anttravels.com/images/logo.png"
                alt="ANT Travels Logo"
                onError={e => { e.target.style.display = 'none' }}
              />
              <div className="navbar-logo-text">
                <span className="navbar-logo-name">ANT Travels</span>
                <span className="navbar-logo-tagline">Best Transport in NCR</span>
              </div>
            </a>

            {/* Desktop Links */}
            <ul className="navbar-links">
              {navItems.map(item =>
                item.children ? (
                  <li key={item.label} className="nav-dropdown">
                    <a href={item.href} className="nav-link nav-dropdown-toggle">
                      {item.label}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
                    </a>
                    <ul className="nav-dropdown-menu">
                      {item.children.map(child => (
                        <li key={child.label}>
                          <a href={child.href} className="nav-dropdown-item" target={child.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label}>
                    <a href={item.href} className="nav-link">{item.label}</a>
                  </li>
                )
              )}
            </ul>

            {/* CTA + Hamburger */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <a
                href="https://anttravels.com/booknowenq.aspx"
                className="btn btn-primary navbar-cta"
                target="_blank"
                rel="noreferrer"
              >
                Send Enquiry
              </a>
              <button
                className="navbar-hamburger"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">✕</button>
        {navItems.map(item => (
          <a
            key={item.label}
            href={item.href}
            className="mobile-nav-link"
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="https://anttravels.com/booknowenq.aspx"
          className="btn btn-primary"
          style={{ marginTop: '24px', justifyContent: 'center' }}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMobileOpen(false)}
        >
          Send Enquiry
        </a>
      </div>
    </>
  )
}
