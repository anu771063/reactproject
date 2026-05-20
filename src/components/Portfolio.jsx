import { useEffect } from 'react'
import gsap from 'gsap'


const projects = [
  { img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80', alt: 'NexCore',  tags: ['AI Infrastructure', 'Machine Learning', 'Platform Dev'], title: 'NexCore',  desc: 'Enterprise AI platform built for real-time inference at scale' },
  { img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80', alt: 'Synthia',  tags: ['NLP', 'Data Analytics', 'ML Engineering'],             title: 'Synthia',  desc: 'Natural language processing engine for enterprise search' },
  { img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80', alt: 'Orbis',    tags: ['Cloud Architecture', 'DevOps', 'Security'],             title: 'Orbis',    desc: 'Multi-cloud infrastructure and CI/CD automation at scale' },
  { img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',   alt: 'Vektor',   tags: ['Product Engineering', 'AI Integration', 'Data Viz'],    title: 'Vektor',   desc: 'Intelligent analytics dashboard for financial services' },
]

export default function Portfolio() {
  useEffect(() => {
    const follower = document.getElementById('img-follower')
    const followerImg = document.getElementById('img-follower-img')
    if (!follower || !followerImg) return

    let followerX = 0, followerY = 0, followerTX = 0, followerTY = 0
    const onMove = e => { followerTX = e.clientX; followerTY = e.clientY }
    document.addEventListener('mousemove', onMove)

    let rafId
    const anim = () => {
      followerX += (followerTX - followerX) * 0.12
      followerY += (followerTY - followerY) * 0.12
      gsap.set(follower, { x: followerX, y: followerY })
      rafId = requestAnimationFrame(anim)
    }
    anim()

    document.querySelectorAll('.pf-item').forEach(item => {
      const img = item.querySelector('.pf-img img')
      item.addEventListener('mouseenter', () => {
        if (img) {
          followerImg.src = img.src
          gsap.to(follower, { scale: 1, opacity: 1, duration: 0.4, ease: 'expo.out' })
        }
      })
      item.addEventListener('mouseleave', () => {
        gsap.to(follower, { scale: 0, opacity: 0, duration: 0.3, ease: 'expo.in' })
      })
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section id="portfolio">
      <div className="portfolio-header">
        <div className="sr">
          <div className="sec-label">Portfolio</div>
          <h2 className="sec-title">Selected work<br />we're <em>built on</em></h2>
        </div>
        <a href="#portfolio" className="btn-outline sr">View latest projects →</a>
      </div>
      <p className="portfolio-sub sr">
        A curated selection of AI and technology projects where engineering precision, data science, and innovative thinking come together to build transformative digital solutions.
      </p>

      <div className="portfolio-grid">
        {projects.map((p, i) => (
          <div className="pf-item sr" key={i}>
            <div className="pf-img">
              <img src={p.img} alt={p.alt} loading="lazy" />
            </div>
            <div className="pf-info">
              <div>
                <div className="pf-tags">
                  {p.tags.map((t, j) => <span className="pf-tag" key={j}>{t}</span>)}
                </div>
                <h3 className="pf-title">{p.title}</h3>
                <p className="pf-desc">{p.desc}</p>
              </div>
              <a href="#" className="pf-link">View Project →</a>
            </div>
          </div>
        ))}
      </div>
      <div className="portfolio-view-all sr">
        <a href="#contact-cta" className="btn-outline">View All Projects →</a>
      </div>
    </section>
  )
}
