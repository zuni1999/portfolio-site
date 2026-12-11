// Reference: uiuxfolio.framer.website. Its two variants switch every 1.2s,
// with a 2.4s / 0.1-bounce spring interrupted at each switch.
const shapes = [
  { layer: 5, base: -13, from: 7, to: -23 },
  { layer: 4, base: 43, from: 15, to: 55 },
  { layer: 3, base: 8, from: 30, to: 0 },
  { layer: 2, base: -35, from: 45, to: 75 },
  { layer: 1, base: -35, from: 45, to: 75 },
]

const tags = [
  ['ANIMATION', 36, 84, -1, 11, 'slate', .5],
  ['USER STORIES', 9, 24, -1, -9, 'slate', .3],
  ['MOCKUPS', 77, 1, 0, -3, 'slate', .4],
  ['SKETCHES', 49, 99, 0, -14, 'purple', 1],
  ['RESEARCH', 78, 73, 0, 8, 'berry', 1],
  ['PROTOTYPES', 18, 57, 0, 2, 'slate', 1],
  ['WIREFRAMES', 93, 41, 0, 4, 'orange', 1],
  ['DESIGN', 32, 33, 0, -4, 'red', 1],
  ['BRANDING', 64, 18, 0, 4, 'blue', 1],
]

export default function HeroArtwork() {
  return <div className="hero-art" aria-hidden="true">
    <div className="hero-art__forms">
      {shapes.map(({ layer, base, from, to }) => <img key={layer}
        className="hero-shape" src={`/assets/hero-shape-${layer}.svg`} alt=""
        style={{ '--rotation-start': `${from - base}deg`, '--rotation-range': `${to - from}deg` }} />)}
      <img className="hero-core" src="/assets/hero-core.svg" alt="" />
    </div>
    <div className="hero-art__lines"><img src="/assets/be261ef0bb6dc76a.svg" alt="" /></div>
    {tags.map(([label, x, y, dx, dy, color, opacity]) => <span key={label}
      className={`art-tag art-tag--${color}`}
      style={{ left: x * 4.15 - 8, top: y * 5.22, opacity, '--tag-x': `${dx * 4.15}px`, '--tag-y': `${dy * 5.22}px` }}>{label}</span>)}
  </div>
}
