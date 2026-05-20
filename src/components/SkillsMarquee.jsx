const skills = [
  { text: 'Large Language Models' },
  { text: 'MLOps & AI Ops', accent: true },
  { text: 'Predictive Analytics' },
  { text: 'Neural Networks' },
  { text: 'Natural Language Processing', accent: true },
  { text: 'Computer Vision' },
  { text: 'Kubernetes & Docker' },
  { text: 'Generative AI', accent: true },
  { text: 'Real-Time Data Pipelines' },
  { text: 'Zero-Trust Security' },
  { text: 'Multi-Cloud Architecture', accent: true },
]

export default function SkillsMarquee() {
  return (
    <div className="skills-wrap">
      <div className="skills-track">
        {[...skills, ...skills].map((s, i) => (
          <span className={`skill-item${s.accent ? ' accent' : ''}`} key={i}>{s.text}</span>
        ))}
      </div>
    </div>
  )
}
