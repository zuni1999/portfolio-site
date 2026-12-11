export default function RollingIcon({ src, size = 24 }) {
  return <span className="rolling-icon" style={{ width: size, height: size }} aria-hidden="true">
    <img src={src} alt="" /><img src={src} alt="" />
  </span>
}
