import Button from './Button'

function Phone({ src, style, title }) {
  return <div className="device device--phone" style={style}><img src={`/assets/${src}`} alt={`${title} mobile interface`} loading="lazy" /><span className="device__island" /></div>
}

function ProjectArtwork({ project }) {
  const a = project.assets
  const phone = (src, x, y, width = 200) => <Phone key={src} src={src} title={project.title} style={{ left: x, top: y, width, height: width * 25 / 12 }} />
  return <div className="project-artwork">
    {['r3p', 'esg'].includes(project.id) && <><div className="device device--browser device--browser-large" style={{ left: project.id === 'r3p' ? 590 : 600, top: project.id === 'r3p' ? 120 : 100, width: 720, height: 470 }}><img className="browser-toolbar" src={`/assets/${a.imgToolbar}`} alt="" /><div className="browser-screen"><img src={`/assets/${a.imgScreen}`} alt={`${project.title} dashboard`} style={{ height: project.id === 'r3p' ? '104.53%' : '211.87%' }} loading="lazy" /></div></div>{(project.id === 'r3p' ? [[a.imgScreenCardR3PProfile, 1150, 300, 210, 338], [a.imgScreenCardR3PAuth, 500, 470, 300, 174]] : [[a.imgScreenCardEsgCarbon, 540, 420, 320, 201], [a.imgScreenCardEsgBenchmark, 1150, 330, 220, 313]]).map(([src,left,top,width,height]) => <img key={src} className="project-card project-card--bordered" src={`/assets/${src}`} alt={`${project.title} interface detail`} style={{left,top,width,height}} loading="lazy" />)}</>}
    {project.id === 'dustro' && [a.imgDeviceMockup, a.imgDeviceMockup1, a.imgDeviceMockup2, a.imgDeviceMockup3].map((src,i) => <img key={src} className="dustro-device" src={`/assets/${src}`} alt={`Dustro mobile app screen ${i + 1}`} style={{ left: 60 + i * 205, top: i % 2 ? 95 : 150 }} loading="lazy" />)}
    {project.id === 'thakeel' && <><div className="device device--browser" style={{ left: 64, top: 110, width: 680, height: 443.889 }}><img className="browser-toolbar" src={`/assets/${a.imgToolbar}`} alt="" /><div className="browser-screen"><img src={`/assets/${a.imgScreen}`} alt="Thakeel marketplace website" loading="lazy" /></div></div>{phone(a.imgScreen1, 570, 170, 190)}{phone(a.imgScreen2, 710, 120, 190)}</>}
    {project.id === 'kluger' && <><div className="device device--tablet" style={{ left: 64, top: 150, width: 560, height: 409.231 }}><img src={`/assets/${a.imgScreen}`} alt="Kluger smart home tablet interface" loading="lazy" /></div>{phone(a.imgScreen1, 560, 100)}{phone(a.imgScreen2, 720, 170)}</>}
    {project.id === 'hdl' && [[a.imgScreenCard, 580, 110, 760, 349], [a.imgScreenCard1, 1110, 300, 260, 335], [a.imgScreenCard2, 520, 430, 420, 193]].map(([src,left,top,width,height]) => <img key={src} className="project-card" src={`/assets/${src}`} alt="HDL building management interface" style={{left,top,width,height}} loading="lazy" />)}
    {['kean', 'athletes'].includes(project.id) && [a.imgScreen, a.imgScreen1, a.imgScreen2, a.imgScreen3].map((src,i) => phone(src, (project.id === 'kean' ? 560 : 64) + i * 200, i % 2 ? 90 : 140))}
  </div>
}

export default function ProjectShowcase({ project }) {
  const reversed = ['thakeel', 'kluger', 'dustro', 'athletes'].includes(project.id)
  const tops = { r3p: 105, thakeel: 138, esg: 138, kluger: 117, hdl: 150, dustro: 117, kean: 137, athletes: 150 }
  return <article className={`project project--${project.id} ${reversed ? 'project--reverse' : ''}`} id={project.id} data-node-id={project.nodeId}>
    <ProjectArtwork project={project} />
    <div className="project-info" style={{ '--info-top': `${tops[project.id]}px` }}>
      <p className="project-label script"><img src="/assets/5910cc59f1d64ca4.svg" alt="" />{project.label}</p>
      <h3>{project.title}</h3><p className="project-description">{project.description}</p>
      <dl className="project-meta"><div><dt>Platform</dt><dd>{project.platform}</dd></div><div><dt>Year</dt><dd>{project.year}</dd></div></dl>
      <ul className="project-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <Button href={`/work/${project.id}`} className="project-case">View full UX case</Button>
    </div>
  </article>
}
