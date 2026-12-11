import PortraitSwap from '../components/PortraitSwap'
import Button from '../components/Button'
import SocialLinks from '../components/SocialLinks'
import { bookingHref, whatsappHref } from '../data/contact'

export default function Contact() {
  return <section className="contact-section" id="contact"><p className="contact-statement">Let me help turn complex<br />requirements into clear,<br />beautiful interfaces.</p>
    <div className="contact-content"><div className="section-heading"><p className="script">To get in touch :</p><div className="contact-heading"><h2>Contact Me</h2><PortraitSwap className="contact-avatar" alt="" /></div></div>
      <div className="contact-cta"><Button primary newTab icon="call" href={bookingHref}>Book a Call</Button><p>Set up a time to talk about<br />your product or design role.</p></div>
      <p className="contact-phone"><a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat with Zunaira on WhatsApp">+92 335 1668621</a> · Lahore, Pakistan</p>
      <div className="contact-follow"><p>Follow me on:</p><SocialLinks contact /></div>
    </div>
  </section>
}
