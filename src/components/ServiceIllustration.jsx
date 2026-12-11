export default function ServiceIllustration({ type }) {
  return <div className={`service-illustration service-illustration--${type}`} aria-hidden="true">
    {type === 0 && <><span className="design-satellite design-satellite--large" /><span className="design-base" /><span className="design-satellite design-satellite--small" /></>}
    {type === 1 && <><span className="build-crossbar" /><span className="build-bar build-bar--left" /><span className="build-bar build-bar--right" /><span className="build-bar build-bar--middle" /></>}
    {type === 2 && <><img className="enhance-piece enhance-piece--small" src="/assets/skill-enhance-0.svg" alt="" /><img className="enhance-piece enhance-piece--main" src="/assets/skill-enhance-1.svg" alt="" /><img className="enhance-piece enhance-piece--back" src="/assets/skill-enhance-2.svg" alt="" /></>}
    <span className="service-orbit" /><span className="service-center" />
  </div>
}
