
const posts = [
  { img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=800&q=80', date: 'May 4, 2026',  title: 'How Large Language Models Are Reshaping Enterprise Decision-Making',    author: 'Esther' },
  { img: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80', date: 'May 9, 2026',  title: 'From Raw Data to Real Intelligence: Building Production ML Pipelines',  author: 'Darrell' },
  { img: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80',    date: 'May 14, 2026', title: 'Zero-Trust Architecture: Why Security Must Be Built Into AI Systems',    author: 'Amelia' },
  { img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',    date: 'May 19, 2026', title: 'Multi-Cloud Strategies for AI Workloads: What Enterprises Need to Know', author: 'Jacob' },
]

export default function Blog() {
  return (
    <section id="blog">
      <div className="blog-header">
        <div className="sr">
          <div className="sec-label">Insights & Research</div>
          <h2 className="sec-title">Latest thinking from our<br /><em>AI</em> &amp; technology team</h2>
        </div>
        <a href="#blog" className="btn-outline sr">All Articles →</a>
      </div>
      <div className="blog-grid">
        {posts.map((p, i) => (
          <div className="blog-card sr" key={i}>
            <div className="blog-img">
              <img src={p.img} alt="Blog" loading="lazy" />
            </div>
            <div className="blog-body">
              <div className="blog-meta">{p.date}</div>
              <h3 className="blog-title">{p.title}</h3>
              <div className="blog-author">By <strong>{p.author}</strong></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
