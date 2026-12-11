import { socials } from '../data/contact'

const contactIcons = ['51495e463ffa8f10.svg', '1a97c74a573c0e9d.svg', 'bedac3a118c3eaba.svg', '791e4c8fa19f02a2.svg']

export default function SocialLinks({ contact = false }) {
  return <div className={`social-links ${contact ? 'social-links--contact' : ''}`}>{socials.map((social, i) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}><span>{social.label}</span><span className="social-link-icon" aria-hidden="true"><img src={`/assets/${contact ? contactIcons[i] : social.icon}`} alt="" /><img src={`/assets/${contact ? '052920a11404c341.svg' : '0033a6a459a2ccbd.svg'}`} alt="" /></span></a>)}</div>
}
