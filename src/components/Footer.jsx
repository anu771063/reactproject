import { useEffect, useRef } from 'react'

const navLinks = [
  { href: '#hero',           label: 'Home' },
  { href: '#about',          label: 'About' },
  { href: '#things-we-offer', label: 'Solutions' },
  { href: '#portfolio',      label: 'Works' },
  { href: '#testimonials',   label: 'Testimonials' },
  { href: '#team',           label: 'Team' },
  { href: '#blog',           label: 'Blog' },
  { href: '#faq',            label: 'FAQs' },
  { href: '#contact-cta',    label: 'Contact' },
]

const serviceLinks = [
  { label: 'AI Development',  href: '#things-we-offer' },
  { label: 'Machine Learning', href: '#things-we-offer' },
  { label: 'Cloud & DevOps',  href: '#things-we-offer' },
  { label: 'Data Engineering', href: '#things-we-offer' },
  { label: 'Cybersecurity',   href: '#things-we-offer' },
]
const companyLinks = [
  { label: 'Case Studies',   href: '#portfolio' },
  { label: 'Pricing',        href: '#contact-cta' },
  { label: 'Careers',        href: '#contact-cta' },
  { label: 'Documentation',  href: '#' },
  { label: 'FAQs',           href: '#faq' },
]
const socials = ['Twitter', 'Facebook', 'Instagram', 'Linkedin', 'Behance', 'Dribbble']

export default function Footer() {
  const trademarkRef = useRef(null)

  useEffect(() => {
    const el = trademarkRef.current
    if (!el) return
    const originalText = el.textContent
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*'
    let interval

    const onEnter = () => {
      let iterations = 0
      clearInterval(interval)
      interval = setInterval(() => {
        el.textContent = originalText.split('').map((c, i) => {
          if (i < iterations) return originalText[i]
          if (c === ' ') return ' '
          return chars[Math.floor(Math.random() * chars.length)]
        }).join('')
        if (iterations >= originalText.length) clearInterval(interval)
        iterations += 0.5
      }, 35)
    }
    const onLeave = () => {
      clearInterval(interval)
      el.textContent = originalText
    }

    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
      clearInterval(interval)
    }
  }, [])

  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="footer-logo-wrap">
            <div className="footer-logo-big">Let's Build<br />Your Next <span>AI</span></div>
          </div>
          <p className="footer-tagline">No. 12, Koramangala 5th Block, Bengaluru, Karnataka 560 034</p>
          <p style={{ fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>+91 80 4710 5500</p>
          <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '24px' }}>hello@reactai.com</p>
          <div className="footer-socials">
            {socials.map(s => <a href="#" className="footer-social" key={s}>{s}</a>)}
          </div>
        </div>
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            {navLinks.map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul className="footer-links">
            {serviceLinks.map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul className="footer-links">
            {companyLinks.map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
      </div>

      <div className="footer-trademark" ref={trademarkRef}>React AI Agency®</div>

      <div className="footer-bottom">
        <p className="footer-copy">React © 2026. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', fontSize: '11px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)' }}>
          <span>AI Development</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span>Machine Learning</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span>Cloud & DevOps</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span>Data Engineering</span>
        </div>
        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}
