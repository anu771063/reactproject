import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Header from './components/Header'
import Offcanvas from './components/Offcanvas'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import About from './components/About'
import BrandsMarquee from './components/BrandsMarquee'
import ThingsWeOffer from './components/ThingsWeOffer'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import Why from './components/Why'
import Team from './components/Team'
import SkillsMarquee from './components/SkillsMarquee'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Blog from './components/Blog'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [pageLoaded, setPageLoaded] = useState(false)
  const [ocOpen, setOcOpen] = useState(false)
  const lenisRef = useRef(null)

  /* ---- Lenis smooth scroll ---- */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    })
    lenisRef.current = lenis

    gsap.ticker.add(time => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', () => ScrollTrigger.update())

    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) { lenis.scrollTo(value, { immediate: true }) }
        return lenis.scroll
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
      },
      pinType: document.body.style.transform ? 'transform' : 'fixed'
    })
    ScrollTrigger.defaults({ scroller: document.body })

    return () => {
      lenis.destroy()
      gsap.ticker.remove(time => lenis.raf(time * 1000))
    }
  }, [])

  /* ---- Offcanvas body lock ---- */
  useEffect(() => {
    const lenis = lenisRef.current
    if (ocOpen) {
      document.body.style.overflow = 'hidden'
      lenis?.stop()
    } else {
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [ocOpen])

  /* ---- Scroll progress bar ---- */
  useEffect(() => {
    const bar = document.getElementById('scroll-progress')
    if (!bar) return
    const onScroll = () => {
      const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100
      bar.style.width = pct + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ---- Page animations (run once after loader) ---- */
  useEffect(() => {
    if (!pageLoaded) return

    /* Hero reveal */
    gsap.to('.hero-tags',   { opacity: 1, y: 0, duration: 0.8,  ease: 'expo.out', delay: 0.1 })
    gsap.to('.hero-label',  { opacity: 1, y: 0, duration: 0.7,  ease: 'expo.out', delay: 0.25 })
    gsap.to('.hero-title .word', { y: '0%', opacity: 1, stagger: 0.08, duration: 1.2, ease: 'expo.out', delay: 0.35 })
    gsap.to('.hero-bottom', { opacity: 1, y: 0, duration: 0.9,  ease: 'expo.out', delay: 0.85 })
    gsap.from('.hero-video-badge', { opacity: 0, x: 30, duration: 0.8, ease: 'expo.out', delay: 1.1 })
    gsap.from('.hero-pill',        { opacity: 0, x: 30, duration: 0.8, ease: 'expo.out', delay: 1.25 })

    /* .sr scroll reveal */
    gsap.utils.toArray('.sr').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.85, ease: 'expo.out' }),
      })
    })

    /* Section title char split */
    document.querySelectorAll('.sec-title, .about-title, .cta-title').forEach(el => {
      el.childNodes.forEach(node => {
        if (node.nodeType === 3) {
          const chars = node.textContent.split('').map(c => {
            const span = document.createElement('span')
            span.className = 'char'
            span.textContent = c === ' ' ? ' ' : c
            span.style.display = 'inline-block'
            span.style.opacity = '0'
            span.style.transform = 'translateY(60%) rotateX(-40deg)'
            span.style.transformOrigin = 'top center'
            span.style.transition = 'opacity 0s, transform 0s'
            return span
          })
          const frag = document.createDocumentFragment()
          chars.forEach(s => frag.appendChild(s))
          node.parentNode.replaceChild(frag, node)
        }
      })
      ScrollTrigger.create({
        trigger: el, start: 'top 85%', once: true,
        onEnter: () => {
          el.querySelectorAll('.char').forEach((c, i) => {
            setTimeout(() => {
              c.style.transition = 'opacity .5s, transform .6s cubic-bezier(.16,1,.3,1)'
              c.style.opacity = '1'
              c.style.transform = 'translateY(0) rotateX(0deg)'
            }, i * 22)
          })
        }
      })
    })

    /* Counter animation */
    document.querySelectorAll('.why-stat .num[data-count]').forEach(el => {
      const target = +el.dataset.count
      const suffix = el.dataset.suffix || '+'
      ScrollTrigger.create({
        trigger: el, start: 'top 85%', once: true,
        onEnter: () => {
          gsap.fromTo({ v: 0 }, { v: target }, {
            v: target, duration: 2, ease: 'power3.out',
            onUpdate: function () { el.textContent = Math.round(this.targets()[0].v) + suffix }
          })
        }
      })
    })

    /* Portfolio stagger */
    gsap.utils.toArray('.pf-item').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el, start: 'top 87%', once: true,
        onEnter: () => gsap.fromTo(el,
          { opacity: 0, y: 40, clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, y: 0,  clipPath: 'inset(0 0 0% 0)', duration: 0.75, delay: i * 0.06, ease: 'expo.out' }
        )
      })
    })

    /* Team cards stagger */
    gsap.utils.toArray('.team-card').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: '#team', start: 'top 75%', once: true,
        onEnter: () => gsap.fromTo(el,
          { opacity: 0, y: 50, scale: 0.96 },
          { opacity: 1, y: 0,  scale: 1, duration: 0.8, delay: i * 0.1, ease: 'expo.out' }
        )
      })
    })

    /* Blog cards stagger */
    gsap.utils.toArray('.blog-card').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: '#blog', start: 'top 78%', once: true,
        onEnter: () => gsap.fromTo(el,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.75, delay: i * 0.09, ease: 'expo.out' }
        )
      })
    })

    /* Why cards */
    gsap.utils.toArray('.why-card').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: '#why', start: 'top 75%', once: true,
        onEnter: () => gsap.fromTo(el,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'expo.out' }
        )
      })
    })

    /* Hero parallax on scroll */
    ScrollTrigger.create({
      trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true,
      onUpdate: self => {
        gsap.set('.hero-bg-img img', { y: self.progress * 100 })
        gsap.set('.hero-title', { y: self.progress * 50 })
        gsap.set('.hero-bottom', { y: self.progress * 20, opacity: 1 - self.progress * 0.6 })
      }
    })

    /* About image badge */
    ScrollTrigger.create({
      trigger: '.about-img-badge', start: 'top 85%', once: true,
      onEnter: () => {
        gsap.fromTo('.about-img-badge',
          { scale: 0.8, opacity: 0, rotation: -10 },
          { scale: 1, opacity: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.7)' }
        )
      }
    })

    /* Magnetic buttons */
    document.querySelectorAll('.btn-primary,.btn-nav,.btn-outline,.s-btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect()
        const x = e.clientX - r.left - r.width / 2
        const y = e.clientY - r.top - r.height / 2
        gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: 'power2.out' })
      })
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' })
      })
    })

    /* Footer social links stagger */
    ScrollTrigger.create({
      trigger: 'footer', start: 'top 80%', once: true,
      onEnter: () => {
        gsap.from('.footer-social', { opacity: 0, y: 20, stagger: 0.06, duration: 0.6, ease: 'expo.out' })
        gsap.from('.footer-links a', { opacity: 0, x: -10, stagger: 0.04, duration: 0.5, ease: 'expo.out' })
      }
    })

    /* About blocks */
    ScrollTrigger.create({
      trigger: '.about-blocks', start: 'top 85%', once: true,
      onEnter: () => {
        gsap.from('.about-block', { opacity: 0, y: 30, stagger: 0.15, duration: 0.7, ease: 'expo.out' })
      }
    })

    /* FAQ entrance */
    gsap.utils.toArray('.faq-item').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => gsap.fromTo(el,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, delay: i * 0.05, ease: 'expo.out' }
        )
      })
    })

    /* Nav active state */
    const sections = document.querySelectorAll('section[id]')
    const navLinks = document.querySelectorAll('.nav-link')
    const onScroll = () => {
      let current = ''
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id })
      navLinks.forEach(link => {
        link.classList.remove('active')
        if (link.getAttribute('href') === '#' + current) link.classList.add('active')
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
      window.removeEventListener('scroll', onScroll)
    }
  }, [pageLoaded])

  return (
    <>
      <Cursor />
      <div id="page-transition" />
      <div id="scroll-progress" />
      <div id="img-follower">
        <img src="" alt="" id="img-follower-img" />
      </div>

      <Loader onLoaded={() => setPageLoaded(true)} />

      <Header onMenuToggle={() => setOcOpen(true)} />
      <Offcanvas isOpen={ocOpen} onClose={() => setOcOpen(false)} />

      <main>
        <Hero />
        <Ticker />
        <About />
        <BrandsMarquee />
        <ThingsWeOffer />
        <Portfolio />
        <Testimonials />
        <Why />
        <Team />
        <SkillsMarquee />
        <FAQ />
        <Contact />
        <Blog />
      </main>

      <Footer />
    </>
  )
}
