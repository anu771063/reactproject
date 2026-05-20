const BASE = 'https://orisa-html-demo.pages.dev/assets/imgs/icons/'
const brands = [1, 2, 3, 4, 5, 6]

export default function BrandsMarquee() {
  return (
    <div className="brands-wrap">
      <div className="brands-track">
        {[...brands, ...brands].map((n, i) => (
          <div className="brand-item" key={i}>
            <img src={`${BASE}brand-${n}.webp`} alt="Brand" />
          </div>
        ))}
      </div>
    </div>
  )
}
