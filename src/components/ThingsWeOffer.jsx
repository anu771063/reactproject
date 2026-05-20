import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'


const offers = [
  {
    num: '01',
    title: 'AI Development',
    description: 'We work with you from the first whiteboard session to production launch. Custom models, LLM integrations, AI-powered features - built around your specific problems, not a generic template.',
    listLeft: ['Custom Model Training', 'LLM Integration', 'AI Architecture Design'],
    listRight: ['API Development', 'Production Deployment'],
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '02',
    title: 'Machine Learning',
    description: 'Good machine learning is mostly about getting the data right. We build the pipelines, train the models, and set up monitoring so your system keeps improving long after we hand it over.',
    listLeft: ['Data Pipeline Engineering', 'Model Training & Tuning', 'Predictive Analytics'],
    listRight: ['MLOps & Monitoring', 'Feature Engineering'],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '03',
    title: 'Cloud & DevOps',
    description: 'We help teams stop fighting their infrastructure. Kubernetes, CI/CD pipelines, cloud migrations - we make it all boring in the best way, so your engineers can focus on what actually matters.',
    listLeft: ['Cloud Architecture', 'CI/CD Pipelines', 'Kubernetes & Docker'],
    listRight: ['Infrastructure as Code', 'Cost Optimization'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '04',
    title: 'Data Engineering',
    description: 'Bad data pipelines kill good AI projects. We build the foundations - ingestion, transformation, warehousing, streaming - so your data is clean, fast, and actually useful when you need it.',
    listLeft: ['Data Warehousing', 'ETL/ELT Pipelines', 'Real-Time Streaming'],
    listRight: ['Analytics Infrastructure', 'Data Governance'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function ThingsWeOffer() {
  const scrollRef = useRef(null)

  useEffect(() => {
    const section = scrollRef.current
    if (!section) return

    const wrapper = section.querySelector('.tow-wrapper')
    const items = wrapper.querySelectorAll('.tow-item')
    if (!items.length) return

    // Stack all items on top of each other; slide non-first items below
    items.forEach((item, i) => {
      gsap.set(item, { zIndex: i })
      if (i !== 0) gsap.set(item, { yPercent: 100 })
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        start: 'top top',
        end: () => `+=${items.length * 50}%`,
        scrub: 1,
        invalidateOnRefresh: true,
      },
      defaults: { ease: 'none' },
    })

    // Each step: scale current down, slide next up simultaneously
    items.forEach((item, i) => {
      tl.to(item, { scale: 0.92 })
      if (items[i + 1]) tl.to(items[i + 1], { yPercent: 0 }, '<')
    })

    return () => { tl.kill() }
  }, [])

  return (
    <section id="things-we-offer">
      <div className="tow-header sr">
        <span className="tow-label">Things we offer</span>
        <span className="tow-since">© Since 2016</span>
      </div>

      <div className="tow-scroll" ref={scrollRef}>
        <div className="tow-wrapper">
          {offers.map((offer, i) => (
            <div className="tow-item" key={i}>
              <div className="tow-item-left">
                <span className="tow-item-num">{offer.num}</span>
                <h2 className="tow-item-title">{offer.title}</h2>
                <div className="tow-item-bottom">
                  <p className="tow-item-desc">{offer.description}</p>
                  <div className="tow-item-lists">
                    <ul>
                      {offer.listLeft.map((t, j) => <li key={j}>{t}</li>)}
                    </ul>
                    <ul>
                      {offer.listRight.map((t, j) => <li key={j}>{t}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="tow-item-right">
                <img src={offer.image} alt={offer.title} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
