import { projects, links } from '../content'
import useReveal from './useReveal'
import { ArrowIcon, GitHubIcon } from './Icons'

export default function Projects() {
  const ref = useReveal()
  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <div className="awards-head reveal">
          <span className="section-label">Data Science Portfolio</span>
          <h2 className="section-title" style={{ color: 'var(--text-900)' }}>Selected Projects</h2>
          <p className="section-desc" style={{ margin: '0.75rem auto 0' }}>Applied machine learning, credit risk, forecasting, and causal inference. Code is on GitHub.</p>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => {
            const Tag = p.link ? 'a' : 'div'
            return (
              <Tag key={i} className={`project-card reveal reveal-delay-${(i % 3) + 1}`} {...(p.link ? { href: p.link, target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <div className="project-tools">{p.tools}</div>
                <div className="project-title">{p.title}</div>
                <p className="project-text">{p.text}</p>
                {p.link && <span className="project-link">View code <ArrowIcon /></span>}
              </Tag>
            )
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <a href={links.github} className="btn btn-outline" target="_blank" rel="noopener noreferrer"><span className="btn-icon"><GitHubIcon /></span>All repositories</a>
        </div>
      </div>
    </section>
  )
}
