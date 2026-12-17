import { education, experience, cvFiles } from '../content'
import useReveal from './useReveal'
import { DownloadIcon } from './Icons'

function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <div key={i} className="timeline-item">
          <div className="tl-period">{item.period}</div>
          <div className="tl-title">{item.title}</div>
          <div className="tl-org">{item.org}</div>
          {item.note && <span className="tl-gpa">{item.note}</span>}
          {item.bullets?.length > 0 && (
            <div className="tl-desc"><ul>{item.bullets.map((n, j) => <li key={j}>{n}</li>)}</ul></div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function CVSection() {
  const ref = useReveal()
  return (
    <section id="cv" ref={ref}>
      <div className="container">
        <div className="cv-top reveal">
          <div>
            <span className="section-label">Curriculum Vitae</span>
            <h2 className="section-title">Education and Experience</h2>
          </div>
          <div className="hero-ctas" style={{ margin: 0 }}>
            <a href={cvFiles.academic} className="btn btn-gold" target="_blank" rel="noopener noreferrer"><DownloadIcon />Academic CV</a>
            <a href={cvFiles.industry} className="btn btn-ghost" target="_blank" rel="noopener noreferrer"><DownloadIcon />Industry Resume</a>
          </div>
        </div>
        <div className="cv-grid">
          <div className="reveal reveal-delay-1"><div className="cv-col-title">Education</div><Timeline items={education} /></div>
          <div className="reveal reveal-delay-2"><div className="cv-col-title">Experience</div><Timeline items={experience} /></div>
        </div>
      </div>
    </section>
  )
}
