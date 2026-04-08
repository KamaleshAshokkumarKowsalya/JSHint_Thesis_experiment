import type { HeroBannerData } from '../types'

function HeroBanner({ title, description }: HeroBannerData) {
  return (
    <section className="hero-banner">
      <div className="hero-overlay">
        <span className="hero-tag">NETFLIX ORIGINAL</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="hero-actions">
          <button className="play-btn">Play</button>
          <button className="list-btn">+ My List</button>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
