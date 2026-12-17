import { teaching, service } from '../content'
import useReveal from './useReveal'

export default function Teaching() {
  const ref = useReveal()
  return (
    <section id="teaching" ref={ref}>
      <div className="container">
        <div className="awards-head reveal">
          <span className="section-label">Teaching and Service</span>
          <h2 className="section-title" style={{ color: 'var(--text-900)' }}>Teaching, Service, and Leadership</h2>
        </div>
        <div className="teach-grid">
          <div className="reveal reveal-delay-1">
            <div className="teach-col-title">Teaching</div>
            {teaching.map((t, i) => (
              <div key={i} className="teach-item">
                <div className="teach-meta">{t.role} · {t.period}</div>
                <div className="teach-title">{t.course}</div>
                {t.text && <p className="teach-text">{t.text}</p>}
              </div>
            ))}
          </div>
          <div className="reveal reveal-delay-2">
            <div className="teach-col-title">Service and Leadership</div>
            {service.map((s, i) => (
              <div key={i} className="teach-item">
                <div className="teach-title">{s.title}</div>
                <p className="teach-text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
