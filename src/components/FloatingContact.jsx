import RollingIcon from './RollingIcon'
import { bookingHref } from '../data/contact'

export default function FloatingContact() {
  return <aside className="floating-contact" aria-label="Availability and booking"><div className="availability"><div className="availability-avatar"><img src="/assets/db4008aac8ebec37.png" alt="" /><img className="availability-status" src="/assets/17159ba81296272f.svg" alt="Available" /></div><div><p>Available for new projects</p><span>Freelance &amp; full-time · Remote</span></div></div><a className="floating-call" href={bookingHref} target="_blank" rel="noopener noreferrer">Book a call<span className="floating-call-icon"><RollingIcon src="/assets/aef94286ad4ddc48.svg" size={18} /></span></a></aside>
}
