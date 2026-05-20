import { useState } from 'react'


const faqs = [
  { q: 'How does your AI development process work?',           a: 'We start with a discovery phase to understand your data, goals, and constraints. From there we move through model design, training, testing, and deployment, with check-ins at each stage so nothing ships blind.' },
  { q: 'How long does a typical AI project take?',             a: 'Depends on the scope, but most projects fall somewhere between 6 and 16 weeks. We scope it properly at the start so there are no surprises halfway through.' },
  { q: 'Do you work with startups or only enterprises?',       a: 'Both. The approach just looks different. With startups we move faster and keep things leaner. With larger teams we spend more time on architecture and integration.' },
  { q: 'Can you integrate AI into our existing tech stack?',   a: 'Yes, that\'s most of what we do. We\'ve worked across cloud-native, on-premise, and hybrid setups and can fit into whatever you\'re already running.' },
  { q: 'How do you handle data security and compliance?',      a: 'We use zero-trust architecture, encrypt data at rest and in transit, and build with GDPR and SOC 2 in mind from day one. Security isn\'t an afterthought for us.' },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  const toggle = idx => setOpenIdx(openIdx === idx ? null : idx)

  return (
    <section id="faq">
      <div className="faq-grid">
        <div className="faq-left">
          <div className="sec-label sr">FAQ</div>
          <h2 className="sec-title sr">Common questions.<br /><em>Straight</em> answers.</h2>
          <div className="faq-img sr">
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80" alt="FAQ" loading="lazy" />
          </div>
        </div>
        <div className="faq-right">
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div className={`faq-item sr${openIdx === i ? ' open' : ''}`} key={i} onClick={() => toggle(i)}>
                <div className="faq-q">
                  <span className="faq-num">{i + 1}</span>
                  <span>{f.q}</span>
                  <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
