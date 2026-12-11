import CaseStudyPage from './pages/CaseStudyPage'
import Hero from './sections/Hero'
import ProjectShowcase from './components/ProjectShowcase'
import OtherWorks from './sections/OtherWorks'
import Skills from './sections/Skills'
import Footer from './sections/Footer'
import { projects } from './data/projects'
import Header from './sections/Header'
import About from './sections/About'
import Contact from './sections/Contact'
import SectionHeading from './components/SectionHeading'
import FloatingContact from './components/FloatingContact'

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path.startsWith('/work/')) return <CaseStudyPage slug={path.slice(6)} />
  return <div className="portfolio"><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><section id="works" aria-label="Selected projects"><div className="works-heading"><SectionHeading eyebrow="What I'm proud of :" centered>Main Works</SectionHeading></div>{projects.map(project => <ProjectShowcase key={project.id} project={project} />)}</section><OtherWorks /><Skills /><About /><Contact /></main><Footer /><FloatingContact /></div>
}
