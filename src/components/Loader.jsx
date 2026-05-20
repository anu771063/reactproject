import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader({ onLoaded }) {
  const lbarRef = useRef(null)
  const lpctRef = useRef(null)
  const loaderRef = useRef(null)

  useEffect(() => {
    gsap.from('.loader-wordmark span', {
      yPercent: 110, opacity: 0, stagger: 0.06, duration: 0.7, ease: 'expo.out', delay: 0.1
    })

    let prog = 0
    const loadInt = setInterval(() => {
      prog += Math.random() * 14 + 4
      if (prog >= 100) {
        prog = 100
        clearInterval(loadInt)
        lbarRef.current.style.width = '100%'
        lpctRef.current.textContent = '100%'
        setTimeout(dismissLoader, 500)
      }
      lbarRef.current.style.width = prog + '%'
      lpctRef.current.textContent = Math.round(prog) + '%'
    }, 100)

    function dismissLoader() {
      gsap.to(loaderRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.1,
        ease: 'expo.inOut',
        onComplete: () => {
          loaderRef.current.style.display = 'none'
          onLoaded()
        }
      })
    }

    return () => clearInterval(loadInt)
  }, [onLoaded])

  return (
    <div id="loader" ref={loaderRef}>
      <div className="loader-wordmark">
        <span>R</span><span>e</span><span>a</span><span>c</span><span>t</span>
      </div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" ref={lbarRef} />
      </div>
      <div className="loader-pct" ref={lpctRef}>0%</div>
    </div>
  )
}
