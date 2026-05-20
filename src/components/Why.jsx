
const stats = [
  { count: 8,   label: 'Years in AI & Technology' },
  { count: 180, label: 'Enterprise Projects Delivered' },
  { count: 120, label: 'Global Clients Served' },
  { count: 99,  label: 'Client Satisfaction Rate', suffix: '%' },
]

const cards = [
  { label: 'AI Models Deployed', num: '2.4K+', desc: 'Production-grade AI models powering enterprise platforms around the world.' },
  { label: 'Enterprise Integrations', num: '340+', desc: 'Seamless integrations with leading cloud, data, and business intelligence platforms.' },
]

export default function Why() {
  return (
    <section id="why">
      <div className="why-grid">
        <div className="why-left">
          <div className="sec-label sr">Why Choose Us</div>
          <h2 className="sec-title sr">Delivering <em>measurable results</em> through AI excellence</h2>
          <p className="why-desc sr">
            We don't just build and hand off. We help you understand what you've got, make it faster, and keep it running without adding fragility.
          </p>
          <div className="why-stats sr">
            {stats.map((s, i) => (
              <div className="why-stat" key={i}>
                <div className="num" data-count={s.count} data-suffix={s.suffix || '+'}>0</div>
                <div className="lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="why-right">
          <div className="why-img-big sr">
            <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80" alt="Why React AI" loading="lazy" />
          </div>
          <div className="why-cards">
            {cards.map((c, i) => (
              <div className="why-card sr" key={i}>
                <div className="c-label">{c.label}</div>
                <div className="c-num">{c.num}</div>
                <div className="c-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
