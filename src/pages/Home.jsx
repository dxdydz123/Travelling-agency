import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Fleet from '../components/Fleet'
import Destinations from '../components/Destinations'
import WhyUs from '../components/WhyUs'
import Packages from '../components/Packages'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  useEffect(() => {
    // Scroll Animation Observer Setup
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Don't unobserve to allow repeating the animation? Let's just unobserve for better performance
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const hiddenElements = document.querySelectorAll('.animate-on-scroll')
    hiddenElements.forEach((el) => observer.observe(el))

    // Scroll to Top Button Visibility Setup
    const scrollBtn = document.getElementById('scroll-top-btn')
    const handleScroll = () => {
      if (window.scrollY > 500) {
        scrollBtn?.classList.add('visible')
      } else {
        scrollBtn?.classList.remove('visible')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el))
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main>
      <Navbar />
      <Hero />
      <Fleet />
      <Destinations />
      <WhyUs />
      <Packages />
      <Testimonials />
      <CTA />
      <Footer />

      {/* Trust Bar directly beneath hero/fleet could go here, but component logic handles it nicely */}

      {/* Floating Scroll to Top button */}
      <button 
        id="scroll-top-btn" 
        className="scroll-top" 
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      </button>
    </main>
  )
}
