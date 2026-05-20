import { useEffect, useState } from 'react'

export default function Contact() {
  const [time, setTime] = useState('00:00:00')

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }))
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="contact-cta">
      <div className="contact-grid">
        <div className="contact-left sr">
          <h2 className="cta-title">Let's Build<br /><em>Intelligence</em><br />Together</h2>
          <div className="contact-btns">
            <a href="mailto:hello@reactai.com" className="btn-primary">Book A Call Now →</a>
            <a href="#portfolio" className="btn-outline">View our Work</a>
          </div>
        </div>
        <div className="contact-right sr">
          <div className="contact-info">
            <h4>Find Us</h4>
            <address>
              No. 12, Koramangala 5th Block<br />
              Bengaluru, Karnataka 560 034<br /><br />
              Level 8, DLF Cyber City, Phase II<br />
              Gurugram, Haryana 122 002
            </address>
            <div className="clock-row">
              <span className="clock-dot" />
              <span>Bengaluru - <span className="clock-time">{time}</span></span>
            </div>
          </div>
          <div className="contact-info">
            <h4>Contact</h4>
            <address>
              <a href="tel:+918047105500">+91 80 4710 5500</a><br />
              <a href="mailto:hello@reactai.com">hello@reactai.com</a><br />
              <a href="mailto:sales@reactai.com">sales@reactai.com</a>
            </address>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: '1.6', maxWidth: '320px', marginTop: '24px' }}>
            An AI & technology agency building intelligent systems, scalable infrastructure, and data-driven products. At React, we engineer the future of enterprise technology.
          </p>
        </div>
      </div>
    </section>
  )
}
