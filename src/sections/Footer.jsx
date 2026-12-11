import { useLayoutEffect, useRef, useState } from 'react'
import SocialLinks from '../components/SocialLinks'
import { email } from '../data/contact'

export default function Footer() {
  const emailButton = useRef(null)
  const emailText = useRef(null)
  useLayoutEffect(() => {
    const button = emailButton.current
    const text = emailText.current
    let active = true
    function fitEmail() {
      if (!active) return
      text.style.fontSize = '100px'
      const naturalWidth = text.offsetWidth
      if (naturalWidth) text.style.fontSize = `${100 * button.clientWidth / naturalWidth}px`
    }
    const observer = new ResizeObserver(fitEmail)
    observer.observe(button)
    document.fonts.ready.then(fitEmail)
    fitEmail()
    return () => { active = false; observer.disconnect() }
  }, [])
  const [message, setMessage] = useState('Click to copy :')
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setMessage('Email copied!') }
    catch { setMessage('Select the email to copy it.'); }
  }
  return <><div className="email-section"><p className="script" role="status">{message}</p><button ref={emailButton} onClick={copyEmail} className="email-copy"><span ref={emailText}>{email}</span></button></div>
    <footer className="site-footer"><div><p className="footer-name">Zunaira Naveed © 2026</p><p className="footer-caption">UI/UX &amp; AI Product Designer</p></div><div className="footer-location"><p>Based in Lahore, Pakistan · GMT+5</p><p className="footer-caption">Open to remote work worldwide · Replies within 24h</p></div><SocialLinks /></footer></>
}
