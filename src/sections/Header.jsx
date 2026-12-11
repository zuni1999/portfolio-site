import { useLayoutEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import { emailHref } from '../data/contact'

const links = [
  ['Works', 'works', '844a75c7e6dfbc87.svg'],
  ['Skills & Tools', 'skills', '4938a84aede283f6.svg'],
  ['About', 'about', 'e0a0a99fcccf8226.svg'],
  ['Connect', 'contact', 'cc8ad9b180acb772.svg'],
]

export default function Header({ homePrefix = '' }) {
  const headerRef = useRef(null)
  useLayoutEffect(() => {
    const updateHeight = () => document.documentElement.style.setProperty('--sticky-header-height', `${headerRef.current.getBoundingClientRect().height}px`)
    const observer = new ResizeObserver(updateHeight)
    observer.observe(headerRef.current)
    window.addEventListener('resize', updateHeight)
    updateHeight()
    return () => { observer.disconnect(); window.removeEventListener('resize', updateHeight) }
  }, [])
  const [open, setOpen] = useState(false)
  return <header ref={headerRef} className="site-header">
    <a href={`${homePrefix}#home`} className="brand" aria-label="Zunaira Naveed home"><span className="brand-mark-wrap"><span className="brand-mark">ZN</span></span><span>Zunaira Naveed</span></a>
    <button className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="site-navigation" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">{links.map(([label, target, icon]) => <a key={target} href={`${homePrefix}#${target}`} onClick={() => setOpen(false)} className={`nav-link nav-link--${target}`}><span>{label}</span><span className="nav-link-icons" aria-hidden="true">{target !== 'works' && <img src="/assets/6660d538e76e3fe9.svg" alt="" />}<img src={`/assets/${icon}`} alt="" />{target === 'works' && <img src="/assets/6660d538e76e3fe9.svg" alt="" />}</span></a>)}</nav>
    <Button primary href={emailHref} className="header-email">Email Me</Button>
  </header>
}
