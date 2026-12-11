import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import { emailHref } from '../data/contact'

const works = [
  ['Get Sponsor', 'Landing', 'bdf7b15b8b5b40c6.png', 992.89],
  ['GotAI', 'Landing', 'b541934a65e3c012.png', 100],
  ['Career Domains', 'UI/UX', 'edf20b19a13a1428.png', 316.21],
  ['Septem Systems', 'Deck', '3ab0bb2d8f9aa503.png', 100],
  ['Aswad Labs', 'Deck', 'ca62db9e38257c11.png', 100],
  ['Thakeel Al-Arabia', 'Deck', '2339454e8453e956.png', 100],
  ['Kluger iPad', 'UI/UX', '587a5a175015f22f.png', 118.42],
  ['ESG Tree', 'UI/UX', '487655d3362106a4.png', 202.85],
]

const slugs = ['get-sponsor', 'gotai', 'career-domains', 'septem-systems', 'aswad-labs', 'thakeel', 'kluger', 'esg']

export default function OtherWorks() {
  return <section className="other-works">
    <SectionHeading eyebrow="What's more :" centered>Other Works</SectionHeading>
    <div className="works-marquee" tabIndex={0} aria-label="Other design projects. Focus or hover to pause."><div className="works-track">{[...works, ...works].map(([name, label, src, height], i) => <a href={`/work/${slugs[i % works.length]}`} tabIndex={i >= works.length ? -1 : undefined} aria-label={`View ${name} case study`} className="work-card" key={`${name}-${i}`} aria-hidden={i >= works.length ? true : undefined}><img src={`/assets/${src}`} alt={name} loading="lazy" style={{ height: `${height}%`, objectFit: height === 100 ? 'cover' : 'fill' }} /><span>{label}</span></a>)}</div></div>
    <p className="marquee-hint script">Auto-scrolls right → left · pauses on hover</p>
    <div className="nda-wrap"><div className="nda-card"><div><p className="nda-eyebrow">UNDER NDA · GOVERNMENT OF PUNJAB, FINANCE DEPARTMENT</p><h3>Punjab Budget Management System</h3><p>Financial dashboards, charts and tables for budget allocation across 8–10 departments. Walkthrough available on request.</p></div><Button primary href={`${emailHref}?subject=Punjab%20Budget%20Management%20System%20walkthrough`}>Request walkthrough</Button></div></div>
  </section>
}
