
const members = [
  { img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80', name: 'Darrell Steward',  role: 'AI Research Engineer' },
  { img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80', name: 'Amelia Courtney',  role: 'Head of Data Science' },
  { img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80', name: 'Esther Howard',    role: 'Cloud Architect' },
  { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', name: 'Jacob Jones',      role: 'CEO & Co-Founder' },
]

export default function Team() {
  return (
    <section id="team">
      <div className="team-header">
        <div className="sr">
          <div className="sec-label">Meet Our Team</div>
          <h2 className="sec-title">The minds<br />behind <em>React</em></h2>
        </div>
        <a href="#contact-cta" className="btn-outline sr">Join our Team →</a>
      </div>
      <div className="team-grid">
        {members.map((m, i) => (
          <div className="team-card sr" key={i}>
            <div className="team-img">
              <img src={m.img} alt={m.name} loading="lazy" />
            </div>
            <div className="team-info">
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
            <a href="#" className="team-card-link">↗</a>
          </div>
        ))}
      </div>
    </section>
  )
}
