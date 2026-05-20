import { useEffect, useState } from 'react'

export default function Header({ onMenuToggle }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="hdr" className={scrolled ? 'scrolled' : ''}>
      <a href="#" className="logo">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="14" fill="#FF2A2A" opacity=".15" />
          <circle cx="16" cy="16" r="6" fill="#FF2A2A" />
        </svg>
        React
      </a>
      <nav>
        <a href="#hero" className="nav-link">Home</a>
        <a href="#things-we-offer" className="nav-link">Solutions</a>
        <a href="#testimonials" className="nav-link">Testimonials</a>
        <a href="#faq" className="nav-link">FAQs</a>
        <a href="#blog" className="nav-link">News</a>
        <a href="#contact-cta" className="nav-link">Contact</a>
      </nav>
      <a href="mailto:hello@reactai.com" className="btn-nav">Let's Talk →</a>
      <button className="menu-toggle" id="menuToggle" aria-label="Menu" onClick={onMenuToggle}>
        <span /><span /><span />
      </button>
    </header>
  )
}
