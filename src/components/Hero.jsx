import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import heroBg from '../images/xu-haiwei-fv1EFjgIb94-unsplash.jpg'

const BLOB_PATH = "M 100 0 C 120 0 135 10 148 22 C 161 34 170 20 182 30 C 194 40 200 58 196 72 C 192 86 180 88 178 102 C 176 116 186 128 182 140 C 178 152 164 158 152 166 C 140 174 138 190 124 196 C 110 202 96 194 82 192 C 68 190 56 198 44 190 C 32 182 28 166 20 156 C 12 146 0 142 0 128 C 0 114 12 108 14 94 C 16 80 4 68 6 54 C 8 40 20 30 32 22 C 44 14 52 0 68 0 C 84 0 88 12 100 12 C 112 12 110 0 100 0 Z"

export default function Hero() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const bg = bgRef.current
    if (!section || !bg) return

    const onMouseMove = e => {
      const rect = section.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / (rect.width / 2)
      const dy = (e.clientY - cy) / (rect.height / 2)
      gsap.to(bg, { x: dx * 12, y: dy * 8, duration: 0.8, ease: 'power2.out' })
    }
    const onMouseLeave = () => {
      gsap.to(bg, { x: 0, y: 0, duration: 1, ease: 'expo.out' })
    }

    section.addEventListener('mousemove', onMouseMove)
    section.addEventListener('mouseleave', onMouseLeave)
    return () => {
      section.removeEventListener('mousemove', onMouseMove)
      section.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <section id="hero" ref={sectionRef}>
      <div className="hero-bg-img" ref={bgRef}>
        <img src={heroBg} alt="" />
      </div>

      <a href="mailto:hello@reactai.com" className="hero-letstalk">
        <svg className="blob-shape" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d={BLOB_PATH} />
        </svg>
        <div className="hero-letstalk-inner">
          <span className="lt-arrow">↗</span>
          <span className="lt-text">Let's Talk</span>
        </div>
      </a>

      <a href="#about" className="hero-video-badge">
        <span className="hero-play">▶</span>
        How we work
      </a>

      <a href="#about" className="hero-pill">
        <span className="hero-pill-dot" />
        How we work
      </a>

      <div className="hero-inner">
        <div className="hero-tags">
          <span className="hero-tag">AI Solutions</span>
          <span className="hero-tag filled">Machine Learning</span>
          <span className="hero-tag">Data Analytics</span>
          <span className="hero-tag">Cloud Infrastructure</span>
        </div>

        <p className="hero-label">AI & Technology Agency</p>

        <h1 className="hero-title">
          <span className="line">
            <span className="word">Building&nbsp;</span><span className="word">the</span>
          </span>
          <span className="line">
            <span className="word"><em>future,</em></span>
          </span>
          <span className="line">
            <span className="word">powered&nbsp;</span><span className="word">by&nbsp;</span><span className="word">intelligence.</span>
          </span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-ctas">
            <a href="#portfolio" className="btn-primary">Explore Our Work →</a>
            <a href="mailto:hello@reactai.com" className="btn-outline">Get a free demo</a>
          </div>
          <div className="hero-email">hello@reactai.com</div>
        </div>
      </div>
    </section>
  )
}
