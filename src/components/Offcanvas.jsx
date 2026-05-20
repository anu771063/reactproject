export default function Offcanvas({ isOpen, onClose }) {
  return (
    <>
      <div className={`oc-overlay${isOpen ? ' show' : ''}`} id="ocOverlay" onClick={onClose} />
      <div id="offcanvas" className={isOpen ? 'open' : ''}>
        <button className="oc-close" id="ocClose" onClick={onClose}>✕</button>
        <div>
          <div className="oc-title">Hello!</div>
          <p className="oc-desc">We build intelligent AI systems, scalable cloud infrastructure, and data-driven solutions that help enterprises grow and compete in the age of technology.</p>
          <div className="oc-avatars">
            <div className="oc-avatar"><img src="https://orisa-html-demo.pages.dev/assets/imgs/template/avatar/avatar-10.webp" alt="" /></div>
            <div className="oc-avatar"><img src="https://orisa-html-demo.pages.dev/assets/imgs/template/avatar/avatar-11.webp" alt="" /></div>
            <div className="oc-avatar"><img src="https://orisa-html-demo.pages.dev/assets/imgs/template/avatar/avatar-12.webp" alt="" /></div>
            <div className="oc-avatar"><img src="https://orisa-html-demo.pages.dev/assets/imgs/template/avatar/avatar-13.webp" alt="" /></div>
            <div className="oc-avatar"><img src="https://orisa-html-demo.pages.dev/assets/imgs/template/avatar/avatar-14.webp" alt="" /></div>
          </div>
        </div>
        <ul className="oc-contact">
          <h4>Get in touch</h4>
          <li><a href="tel:+918047105500">+91 80 4710 5500</a></li>
          <li><a href="mailto:hello@reactai.com">hello@reactai.com</a></li>
          <li>No. 12, Koramangala 5th Block<br />Bengaluru, Karnataka 560 034</li>
        </ul>
        <div className="oc-social">
          <h4>Follow Us</h4>
          <div className="oc-social-links">
            <a href="#" className="oc-social-link">Twitter</a>
            <a href="#" className="oc-social-link">Facebook</a>
            <a href="#" className="oc-social-link">Linkedin</a>
            <a href="#" className="oc-social-link">Instagram</a>
            <a href="#" className="oc-social-link">Youtube</a>
          </div>
        </div>
      </div>
    </>
  )
}
