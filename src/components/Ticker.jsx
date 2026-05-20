const items = ['AI Development', 'Machine Learning', 'Data Engineering', 'Cloud Infrastructure', 'Cybersecurity', 'AI Automation', 'Deep Learning']

export default function Ticker() {
  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <div className="ticker-item" key={i}>
            <span className="ticker-dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
