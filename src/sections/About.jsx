import SectionHeading from '../components/SectionHeading'
import ResumeBanner from '../components/ResumeBanner'

const jobs = [
  ['UI/UX & Product Designer', 'Sledge (US)', '2026 → Now'],
  ['UI/UX Designer', 'Septem Systems', '2025 → 2026'],
  ['UI/UX Designer', 'Ribbash Digital', '2024'],
  ['UI/UX & Graphic Trainee', 'Seebiz', '2024'],
]

export default function About() {
  return <>
    <ResumeBanner />
    <section id="about" className="about-section"><SectionHeading eyebrow="Who am I :">About Me</SectionHeading>
      <div className="about-body"><p className="about-intro"><span>I'm Zunaira Naveed,</span><br />a Lahore-based<br />UI/UX &amp; AI Product Designer.</p>
        <div className="about-photos" tabIndex={0} aria-label="Photos of Zunaira; hover or focus to reveal the second photo"><div className="photo photo--back"><img src="/assets/1a49069116981e72.png" alt="Zunaira Naveed" loading="lazy" /></div><div className="photo photo--front"><img src="/assets/db4008aac8ebec37.png" alt="Zunaira Naveed portrait" loading="lazy" /></div></div>
        <div className="about-story"><div className="about-paragraphs"><p>I'm a UI/UX and Product Designer with 3 years of experience designing web and mobile interfaces, SaaS workflows and government platforms.</p><p>I love working with product managers and developers to turn complex requirements into clear interfaces, using AI tools to move faster.</p></div>
          <div className="recent-jobs"><h3>Recent jobs /</h3><ul>{jobs.map(([role,company,years]) => <li key={company}><strong>{role}</strong><span>{company}</span><span>{years}</span></li>)}</ul></div>
          <p className="education">BS Computer Science · Virtual University of Pakistan (2019 → 2023)</p>
        </div>
      </div>
    </section>
  </>
}
