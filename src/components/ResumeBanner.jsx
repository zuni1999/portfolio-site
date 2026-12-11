import { useEffect, useRef, useState } from 'react'
import { resumeHref } from '../data/contact'

export default function ResumeBanner() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.15 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return <div className="cv-section" ref={ref}>
    <a href={resumeHref} download="Zunaira-Naveed-Resume.pdf" className={`cv-bar${visible ? ' is-visible' : ''}`} aria-label="Download Zunaira Naveed's resume (PDF)">
      <span className="cv-left"><strong>CV</strong><span className="script">My detailed resume in PDF</span></span>
      <span className="cv-badge" aria-hidden="true"><span className="cv-badge-shape" /><span className="cv-badge-label">PDF</span></span>
    </a>
  </div>
}
