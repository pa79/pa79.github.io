import { cvFiles, papers, links } from '../content'
import useReveal from './useReveal'
import { ArrowIcon } from './Icons'

export default function Hire() {
  const ref = useReveal()
  const jmp = papers.find(p => p.type === 'jmp')
  const go = (id) => (e) => { e.preventDefault(); document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <section id="hire" ref={ref}>
      <div className="container">
        <div className="hire-grid">
          <div className="hire-card reveal reveal-delay-1">
            <span className="section-label">For Academic Search Committees</span>
            <h3>Research, teaching, and service</h3>
            {jmp && <p className="hire-jmp"><strong>Job Market Paper.</strong> {jmp.title}</p>}
            <div className="hire-links">
              <a href={cvFiles.academic} target="_blank" rel="noopener noreferrer">Academic CV (PDF) <ArrowIcon /></a>
              <a href="#research" onClick={go('#research')}>Papers and presentations <ArrowIcon /></a>
              <a href="#teaching" onClick={go('#teaching')}>Teaching and service <ArrowIcon /></a>
            </div>
          </div>
          <div className="hire-card reveal reveal-delay-2">
            <span className="section-label">For Industry Teams</span>
            <h3>Data science, experimentation, and causal inference</h3>
            <p className="hire-jmp">Python, SQL, and R pipelines on millions of records; A/B tests and causal measurement; machine learning with clear business readouts.</p>
            <div className="hire-links">
              <a href={cvFiles.industry} target="_blank" rel="noopener noreferrer">Industry resume (PDF) <ArrowIcon /></a>
              <a href="#projects" onClick={go('#projects')}>Data science projects <ArrowIcon /></a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">Code on GitHub <ArrowIcon /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
