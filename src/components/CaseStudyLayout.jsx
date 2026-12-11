import { useLayoutEffect, useRef, useState } from 'react'

// Fixed artwork canvases preserve Figma's image crops while the surrounding layout reflows.
function Artwork({ node, project }) {
  const ref = useRef(null)
  const width = parseFloat(node.style.width)
  const height = parseFloat(node.style.height)
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [width])
  return <div ref={ref} className="case-artwork" style={{ width: '100%', maxWidth: width, aspectRatio: `${width} / ${height}` }}>
    <div style={{ ...node.style, position: 'absolute', left: 0, top: 0, transform: `scale(${scale})`, transformOrigin: 'top left' }} data-layout={node.name}>
      {node.children.map((child, index) => <LayoutNode key={index} node={child} project={project} inArtwork />)}
    </div>
  </div>
}

function LayoutNode({ node, project, inArtwork = false, section = false }) {
  if (typeof node === 'string') return node
  const { style, name, children, src } = node
  if (!inArtwork && parseFloat(style.width) > 150 && style.width.endsWith('px') && style.height?.endsWith('px')) {
    return <Artwork node={node} project={project} />
  }
  let Tag = section ? 'section' : node.tag
  if (node.tag === 'p' && style.fontSize === '48px') Tag = 'h2'
  if (node.tag === 'p' && style.fontSize === '22px') Tag = 'h3'
  if (name === 'Title' || style.fontSize === '64px') Tag = 'h1'
  const isTitle = Tag === 'h1'
  if (node.tag === 'img') {
    const imageStyle = { ...style }
    if (src.endsWith('.svg')) { delete imageStyle.width; delete imageStyle.height }
    return <img src={src} alt={src.endsWith('.svg') ? '' : `${project} interface`} loading="lazy" decoding="async" style={imageStyle} />
  }
  const artworkChild = !inArtwork && !style.width && children.find(child => typeof child !== 'string' && child.style.width?.endsWith('px') && parseFloat(child.style.width) > 150 && child.style.height?.endsWith('px'))
  const layoutStyle = artworkChild ? { ...style, width: artworkChild.style.width } : style
  const row = style.display === 'flex' && style.flexDirection !== 'column'
  return <Tag className={`case-node${row ? ' case-row' : ''}${isTitle ? ' case-title' : ''}`} style={layoutStyle} data-layout={name || undefined}>
    {children.map((child, index) => isTitle && typeof child !== 'string'
      ? <span key={index} style={{ ...child.style, display: 'block' }}>{child.children}</span>
      : <LayoutNode key={index} node={child} project={project} inArtwork={inArtwork} />)}
  </Tag>
}

export default function CaseStudyLayout({ sections, project }) {
  return sections.map((section, index) => <div key={section.name} id={['case-top', 'overview', 'process', 'design', 'outcome'][index]} className="case-section"><LayoutNode node={section} project={project} section /></div>)
}
