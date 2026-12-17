import { awards } from '../content'
import useReveal from './useReveal'

export default function Awards() {
  const ref = useReveal(0.1)
  return (
    <section id="awards" ref={ref}>
      <div className="container">
        <div className="awards-head reveal">
          <span className="section-label">Recognition</span>
          <h2 className="section-title" style={{ color: 'var(--text-900)' }}>Awards and Honors</h2>
        </div>
        <div className="awards-grid">
          {awards.map((a, i) => (
            <div key={i} className={`award-card reveal reveal-delay-${(i % 4) + 1}`}>
              <div className="award-icon">★</div>
              <div className="award-text">
                <div className="award-name">{a.name}</div>
                <div className="award-year">{a.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
