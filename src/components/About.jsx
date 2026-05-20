const BASE = 'https://orisa-html-demo.pages.dev/assets/imgs/template/avatar/'

export default function About() {
  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-left sr">
          <div className="about-section-label">About Us</div>
          <h2 className="about-title">We build <em>intelligent systems</em> that transform and scale</h2>
          <p className="about-body">
            We combine AI research, engineering, and product thinking{' '}
            <strong>to ship technology that actually works</strong> in the real world, not just in demos.
          </p>
          <div className="about-team-row">
            <div className="avatar-stack">
              {[1,2,3,4,5].map(n => (
                <div className="avatar-sm" key={n}>
                  <img src={`${BASE}avatar-${n}.webp`} alt="" />
                </div>
              ))}
              <div className="avatar-plus">+</div>
            </div>
            <div className="about-team-text">Our team of AI engineers &amp; technology experts</div>
          </div>
          <div className="about-blocks">
            <div className="about-block">
              <h4>Technical Excellence</h4>
              <p>We've spent 10+ years building systems that hold up under real conditions. Not just prototypes, but things that run in production.</p>
            </div>
            <div className="about-block">
              <h4>Innovation & R&D</h4>
              <p>We stay close to where research meets production and push that boundary into every project we take on.</p>
            </div>
          </div>
        </div>
        <div className="about-right sr">
          <div className="about-img-wrap">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="About React AI" loading="lazy" />
          </div>
          <div className="about-img-badge">
            <big>8+</big>
            <small>Years in<br />AI & Tech</small>
          </div>
        </div>
      </div>
    </section>
  )
}
