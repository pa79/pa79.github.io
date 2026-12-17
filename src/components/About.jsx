import { about } from '../content'
import useReveal from './useReveal'

export default function About() {
  const ref = useReveal(0.12)
  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div className="about-layout">
          <div>
            <div className="reveal">
              <span className="section-label">About Me</span>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>{about.heading}</h2>
            </div>
            {about.paragraphs.map((p, i) => (
              <p key={i} className={`about-bio reveal reveal-delay-${Math.min(i + 1, 4)}`}>{p}</p>
            ))}
            <div className="about-interests reveal reveal-delay-4">
              <h3>Research Interests</h3>
              <div className="interests-tags">
                {about.interests.map(i => <span key={i} className="interest-tag">{i}</span>)}
              </div>
            </div>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="skills-panel">
              <p className="skills-panel-title">Technical Toolkit</p>
              {about.skillGroups.map(g => (
                <div key={g.label} className="skill-group">
                  <p className="skill-group-label">{g.label}</p>
                  <div className="skill-chips">{g.skills.map(s => <span key={s} className="skill-chip">{s}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
