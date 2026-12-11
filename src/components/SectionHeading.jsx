export default function SectionHeading({ eyebrow, children, centered = false }) {
  return <div className={`section-heading ${centered ? 'section-heading--center' : ''}`}>
    <p className="script">{eyebrow}</p><h2>{children}</h2>
  </div>
}
