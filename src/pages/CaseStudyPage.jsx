import { useEffect, useState } from 'react'
import Header from '../sections/Header'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'
import Button from '../components/Button'
import CaseStudyLayout from '../components/CaseStudyLayout'
import { caseOrder, caseNames, loadCaseStudy } from '../data/caseStudies'

export default function CaseStudyPage({ slug }) {
  const [study, setStudy] = useState(null)
  const [active, setActive] = useState('overview')
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let cancelled = false
    const request = loadCaseStudy(slug)
    if (!request) return
    request.then(data => { if (!cancelled) { setStudy(data); document.title = `${data.title} — Zunaira Naveed` } }).catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [slug])
  useEffect(() => {
    if (!study) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-10% 0px -65% 0px' })
    document.querySelectorAll('.case-section[id]:not(#case-top)').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [study])
  const next = (caseOrder.indexOf(slug) + 1) % caseOrder.length
  const missing = !caseOrder.includes(slug) || failed
  return <div className="portfolio case-study"><a className="skip-link" href="#main">Skip to content</a><Header homePrefix="/" />
    {missing ? <main id="main" className="case-message"><h1>{failed ? 'Unable to load this project' : 'Project not found'}</h1><Button href="/#works">Back to all works</Button></main> : <>
      <nav className="case-navigation" aria-label="Case study sections"><a href="/#works">← All works</a>{['overview', 'process', 'design', 'outcome'].map(id => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setActive(id)}>{id === 'process' && ['gotai','get-sponsor','career-domains'].includes(slug) ? 'Structure' : id === 'process' && ['septem-systems','aswad-labs'].includes(slug) ? 'Storyline' : id === 'design' && ['septem-systems','aswad-labs'].includes(slug) ? 'Slides' : id[0].toUpperCase() + id.slice(1)}</a>)}</nav>
      <main id="main">{study ? <CaseStudyLayout sections={study.sections} project={study.title} /> : <p className="case-message" role="status">Loading project…</p>}
        {study && <section className="case-next"><div><p className="script">Next project :</p><h2>{caseNames[next]} →</h2></div><Button href={`/work/${caseOrder[next]}`}>View next case</Button></section>}
        <Contact />
      </main>
    </>}<Footer />
  </div>
}
