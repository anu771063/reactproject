import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const BASE = 'https://orisa-html-demo.pages.dev/assets/imgs/template/avatar/'
const BLOB_PATH = "M 100 0 C 120 0 135 10 148 22 C 161 34 170 20 182 30 C 194 40 200 58 196 72 C 192 86 180 88 178 102 C 176 116 186 128 182 140 C 178 152 164 158 152 166 C 140 174 138 190 124 196 C 110 202 96 194 82 192 C 68 190 56 198 44 190 C 32 182 28 166 20 156 C 12 146 0 142 0 128 C 0 114 12 108 14 94 C 16 80 4 68 6 54 C 8 40 20 30 32 22 C 44 14 52 0 68 0 C 84 0 88 12 100 12 C 112 12 110 0 100 0 Z"

const testimonials = [
  {
    avatar: `${BASE}avatar-8.webp`, name: 'Hannah Lee', role: 'Chief Technology Officer', location: 'NovaTech Systems',
    brand: 'NovaTech', brandIcon: '◈', brandColor: 'var(--primary)',
    quote: '"A rare combination of deep AI expertise and engineering precision. The ML pipeline they built cut our processing time by 60%."',
    stars: 5,
  },
  {
    avatar: `${BASE}avatar-6.webp`, name: 'Amelia Wright', role: 'VP of Engineering', location: 'London, United Kingdom',
    brand: 'Cloudify', brandIcon: '☁', brandColor: '#22c55e',
    quote: '"They delivered not just a solution, but a complete AI transformation. Strategic, rigorous, and incredibly results-oriented."',
    stars: 5, dividerColor: 'var(--primary)',
  },
  {
    avatar: `${BASE}avatar-7.webp`, name: 'Lucas Moreno', role: 'Head of Data Science', location: 'Barcelona, Spain',
    brand: 'DataAxis', brandIcon: '⚡', brandColor: '#f97316',
    quote: '"The collaboration was seamless from discovery to deployment. Their ML models significantly improved our prediction accuracy."',
    stars: 4.5,
  },
  {
    avatar: `${BASE}avatar-9.webp`, name: 'James Whitfield', role: 'CEO & Founder', location: 'San Francisco, USA',
    brand: 'Prism AI', brandIcon: '◈', brandColor: '#8b5cf6',
    quote: '"Working with React AI transformed how our platform thinks and scales. Our decision accuracy improved within the first quarter."',
    stars: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const trackRef = useRef(null)

  const goTo = idx => {
    const total = testimonials.length
    const newIdx = ((idx % total) + total) % total
    setCurrent(newIdx)
    const track = trackRef.current
    if (!track) return
    const cards = track.querySelectorAll('.testi-card')
    const cardW = cards[0] ? cards[0].offsetWidth + 20 : 0
    gsap.to(track, { x: -newIdx * cardW, duration: 0.8, ease: 'expo.out' })
    cards.forEach((c, i) => {
      gsap.to(c, { opacity: i === newIdx ? 1 : 0.5, scale: i === newIdx ? 1 : 0.97, duration: 0.5 })
    })
  }

  useEffect(() => {
    let startX = 0
    const track = trackRef.current
    if (!track) return
    const onDown = e => { startX = e.clientX }
    const onUp = e => {
      const diff = startX - e.clientX
      if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1)
    }
    track.addEventListener('mousedown', onDown)
    track.addEventListener('mouseup', onUp)

    let auto = setInterval(() => goTo(current + 1), 5000)
    track.addEventListener('mouseenter', () => clearInterval(auto))
    track.addEventListener('mouseleave', () => { auto = setInterval(() => goTo(current + 1), 5000) })

    return () => {
      track.removeEventListener('mousedown', onDown)
      track.removeEventListener('mouseup', onUp)
      clearInterval(auto)
    }
  }, [current])

  return (
    <section id="testimonials">
      <div className="testi-header">
        <div className="testi-header-left sr">
          <svg className="testi-icon" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="10" r="7" fill="var(--primary)" />
            <circle cx="34" cy="16" r="7" fill="var(--primary)" />
            <circle cx="34" cy="28" r="7" fill="var(--primary)" />
            <circle cx="22" cy="34" r="7" fill="var(--primary)" />
            <circle cx="10" cy="28" r="7" fill="var(--primary)" />
            <circle cx="10" cy="16" r="7" fill="var(--primary)" />
            <circle cx="22" cy="22" r="8" fill="var(--primary)" />
          </svg>
          <h2>Trusted by Innovators</h2>
          <p>Real client experiences that speak to the power of our AI solutions.</p>
        </div>
        <div className="slider-btns sr">
          <button className="s-btn" id="tPrev" onClick={() => goTo(current - 1)}>←</button>
          <button className="s-btn" id="tNext" onClick={() => goTo(current + 1)}>→</button>
        </div>
      </div>

      <div className="testi-track-wrap">
        <div className="testi-track" id="testiTrack" ref={trackRef}>
          {testimonials.map((t, i) => (
            <div className="testi-card" key={i}>
              <div>
                <div className="testi-top">
                  <div className="testi-avatar"><img src={t.avatar} alt={t.name} /></div>
                  <div className="testi-brand-name">
                    <div className="testi-brand-icon" style={{ background: t.brandColor }}>{t.brandIcon}</div>
                    {t.brand}
                  </div>
                </div>
                <p className="testi-quote">{t.quote}</p>
                <div className="testi-stars">
                  {[1,2,3,4,5].map(s => (
                    <span key={s} className={t.stars < s ? 'half' : ''}>★</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="testi-divider" style={t.dividerColor ? { background: t.dividerColor } : {}} />
                <div className="testi-author">
                  <div className="name">{t.name}</div>
                  <div className="role">{t.role}</div>
                  <div className="location">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="testi-blob-cta">
        <a href="#contact-cta" className="testi-blob-btn">
          <svg className="blob-shape" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d={BLOB_PATH} />
          </svg>
          <div className="testi-blob-btn-inner">CLIENT<br />STORIES</div>
        </a>
      </div>
    </section>
  )
}
