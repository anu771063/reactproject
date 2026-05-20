import { useState, useRef } from 'react'
import gsap from 'gsap'


const services = [
  { num: '[01]', name: 'AI Development',      img: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=600&q=80', desc: 'Custom AI models and intelligent systems tailored to solve your most complex business challenges at scale.' },
  { num: '[02]', name: 'Machine Learning',    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80', desc: 'Predictive analytics and ML pipelines that turn raw data into actionable intelligence and competitive advantage.' },
  { num: '[03]', name: 'Cloud & DevOps',      img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80', desc: 'Scalable cloud architecture and automated DevOps workflows that keep your systems fast, reliable, and resilient.' },
  { num: '[04]', name: 'Data Engineering',    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', desc: 'End-to-end data pipelines, warehousing, and analytics infrastructure built for enterprise-grade scale.' },
  { num: '[05]', name: 'Cybersecurity',       img: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=600&q=80', desc: 'Proactive threat detection, zero-trust architecture, and compliance frameworks to protect your entire stack.' },
  { num: '[06]', name: 'Product Engineering', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80', desc: 'Full-stack development and system design for high-performance digital products that users love.' },
]

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0)
  const mainImgRef = useRef(null)

  const changeService = (idx, type) => {
    if (idx === activeIdx) return
    setActiveIdx(idx)
    const img = mainImgRef.current
    if (!img) return
    const newSrc = services[idx].img
    if (type === 'click') {
      gsap.to(img, { opacity: 0, scale: 1.04, duration: 0.25, ease: 'power2.in', onComplete: () => {
        img.src = newSrc
        gsap.to(img, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' })
      }})
    } else {
      gsap.to(img, { opacity: 0, y: 10, duration: 0.2, ease: 'power2.in', onComplete: () => {
        img.src = newSrc
        gsap.to(img, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' })
      }})
    }
  }

  return (
    <section id="services">
      <div className="services-new-wrap">
        <div className="services-new-left sr">
          <div className="services-new-header">
            <div className="sec-label">
              <span>OUR SOLUTIONS</span>
              <a href="#">↗</a>
              <span style={{ flex: 1 }} />
              <a href="#" className="sec-since">Since 2016</a>
            </div>
          </div>
          <div className="svc-main-img" id="svcMainImg">
            <img src={services[activeIdx].img} alt="Service" ref={mainImgRef} loading="lazy" />
          </div>
          <div className="svc-count-row">
            <span className="svc-count-big">38</span>
            <span className="svc-count-plus">+</span>
            <span className="svc-count-label">AI systems deployed</span>
          </div>
        </div>

        <div className="sr">
          <div className="services-new-list">
            {services.map((svc, i) => (
              <div
                key={i}
                className={`svc-item-new${activeIdx === i ? ' active' : ''}`}
                onClick={() => changeService(i, 'click')}
                onMouseEnter={() => changeService(i, 'hover')}
              >
                <div className="svc-item-new-header">
                  <span className="svc-num">{svc.num}</span>
                  <span className="svc-item-new-name">{svc.name}</span>
                  <div className="svc-item-new-thumb">
                    <img src={svc.img} alt="" />
                  </div>
                </div>
                <div className="svc-item-new-body">
                  <p>{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '48px' }}>
            <a href="mailto:hello@reactai.com" className="btn-primary">Get a free demo →</a>
          </div>
        </div>
      </div>
    </section>
  )
}
