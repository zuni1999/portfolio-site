import PortraitSwap from '../components/PortraitSwap'
import Button from '../components/Button'
import HeroArtwork from '../components/HeroArtwork'
import { bookingHref } from '../data/contact'

export default function Hero() {
  return <section className="hero-section" id="home" aria-label="Introduction">
    <div className="hero-grid" aria-hidden="true" />
    <HeroArtwork />
    <div className="hero-copy">
      <p className="script">Welcome to my portfolio!</p>
      <h1><span>I'm Zunaira Naveed,</span><br />a UI/UX &amp; AI<br />Product Designer.</h1>
      <div className="hero-value"><PortraitSwap className="hero-avatar" /><p>My main value:<br />Turning complex requirements into clear interfaces.</p></div>
      <div className="hero-actions"><Button primary newTab href={bookingHref}>Hire Me</Button><Button href="#works">See my works</Button></div>
    </div>
  </section>
}
