import { useEffect } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  useEffect(() => {
    const dot = document.getElementById('cur-dot')
    const ring = document.getElementById('cur-ring')
    const curText = document.getElementById('cur-text')
    let mx = 0, my = 0, rx = 0, ry = 0

    const onMove = e => {
      mx = e.clientX
      my = e.clientY
      gsap.to(dot, { x: mx, y: my, duration: 0.06, ease: 'none' })
      gsap.to(curText, { x: mx + 20, y: my - 20, duration: 0.12, ease: 'none' })
    }
    document.addEventListener('mousemove', onMove)

    let rafId
    const animRing = () => {
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      gsap.set(ring, { x: rx, y: ry })
      rafId = requestAnimationFrame(animRing)
    }
    animRing()

    const addHover = el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'))
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'))
    }
    document.querySelectorAll('a,button,.svc-item,.pf-item,.testi-card,.blog-card,.team-card,.faq-item')
      .forEach(addHover)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div id="cur-dot" />
      <div id="cur-ring" />
      <div id="cur-text" />
    </>
  )
}
