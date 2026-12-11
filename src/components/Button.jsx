import RollingIcon from './RollingIcon'

const icons = { arrow: 'c2eff6f2d15fa331.svg', wave: 'aa11b4624878d439.svg', call: '25f30290425de662.svg' }

export default function Button({ children, href, primary = false, icon, onClick, className = '', newTab = false }) {
  const Tag = href ? 'a' : 'button'
  const iconName = icon || (primary ? 'wave' : 'arrow')
  return <Tag href={href} target={href && newTab ? '_blank' : undefined} rel={href && newTab ? 'noopener noreferrer' : undefined} onClick={onClick} type={href ? undefined : 'button'} className={`button ${primary ? 'button--primary' : ''} ${className}`}>
    {children}<RollingIcon src={`/assets/${icons[iconName]}`} size={iconName === 'arrow' ? 20 : 24} />
  </Tag>
}
