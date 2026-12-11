import ServiceIllustration from '../components/ServiceIllustration'
import SectionHeading from '../components/SectionHeading'
import { services, skillLists, stats } from '../data/skills'


export default function Skills() {
  return <section className="skills-section" id="skills">
    <SectionHeading eyebrow="What and How :">Skills &amp; Tools</SectionHeading>
    <div className="skills-body">{services.map((service, index) => {
      const list = skillLists[index]
      return <article className="skill-row" key={service.title}>
        <ServiceIllustration type={index} />
        <div className="service"><h3>{service.title}</h3><p>{service.description}</p></div>
        <div className="skill-lists"><div><h3>{list.title}</h3><ul>{list.items.map((item, itemIndex) => <li key={item} className={list.title === 'I do' && itemIndex === 1 ? 'is-highlighted' : ''}><img src="/assets/3e370fb1556f6b8a.svg" alt="" />{item}</li>)}</ul></div></div>
      </article>
    })}</div>
    <dl className="stats">{stats.map(stat => <div key={stat.value}><dt>{stat.value}</dt><dd>{stat.label}</dd></div>)}</dl>
  </section>
}
