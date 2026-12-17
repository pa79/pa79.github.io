import { useState } from 'react'
import { papers, links } from '../content'
import useReveal from './useReveal'

const groups = [
  { type: 'jmp', label: 'Job Market Paper', badge: 'badge-award' },
  { type: 'publication', label: 'Peer-Reviewed Publications', badge: 'badge-journal' },
  { type: 'review', label: 'Under Review', badge: 'badge-working' },
  { type: 'working', label: 'Working Papers', badge: 'badge-working' },
  { type: 'progress', label: 'Work in Progress', badge: 'badge-conference' },
  { type: 'presentation', label: 'Selected Presentations', badge: 'badge-conference' },
]

function Paper({ paper, badge, label, open, onToggle }) {
  const hasBody = paper.abstract || paper.link || paper.award
  return (
    <div className={`research-card${paper.type === 'jmp' ? ' research-card-jmp' : ''}`}>
      <div className="research-card-header" onClick={hasBody ? onToggle : undefined} style={hasBody ? undefined : { cursor: 'default' }}>
        <div className="research-card-left">
          <div className="research-card-meta">
            <span className={`badge ${badge}`}>{label}</span>
            {paper.year && <span className="research-meta-year">{paper.year}</span>}
            {paper.award && <span className="badge badge-award">Award</span>}
          </div>
          <h3 className="research-card-title">{paper.title}</h3>
          {paper.status && <span className="research-meta-venue">{paper.status}</span>}
          <p className="research-card-authors">{paper.authors}</p>
        </div>
        {hasBody && <button className={`research-toggle${open ? ' open' : ''}`} aria-label={open ? 'Collapse' : 'Expand'} tabIndex={-1}>+</button>}
      </div>
      {hasBody && (
        <div className={`research-body${open ? ' open' : ''}`}>
          <div className="research-body-inner">
            {paper.award && <div className="research-award-note">{paper.award}</div>}
            {paper.abstract && <p className="research-abstract">{paper.abstract}</p>}
            <div className="research-actions">
              {paper.link && <a href={paper.link} className="research-link research-link-primary" target="_blank" rel="noopener noreferrer">{paper.linkLabel || 'View paper'}</a>}
              <a href={links.scholar} className="research-link research-link-ghost" target="_blank" rel="noopener noreferrer">Google Scholar</a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Research() {
  const ref = useReveal()
  const [expanded, setExpanded] = useState(null)
  const [filter, setFilter] = useState('all')
  const present = groups.filter(g => papers.some(p => p.type === g.type))
  const shown = filter === 'all' ? present : present.filter(g => g.type === filter)

  return (
    <section id="research" ref={ref}>
      <div className="container">
        <div className="research-head reveal">
          <span className="section-label">Research</span>
          <h2 className="section-title" style={{ color: 'var(--text-900)' }}>Papers and Presentations</h2>
          <p className="section-desc" style={{ margin: '0.75rem auto 0' }}>Click a paper to see its summary and links.</p>
        </div>

        <div className="research-filters reveal reveal-delay-1">
          <button className={`filter-btn${filter === 'all' ? ' active' : ''}`} onClick={() => setFilter('all')}>All</button>
          {present.map(g => (
            <button key={g.type} className={`filter-btn${filter === g.type ? ' active' : ''}`} onClick={() => setFilter(g.type)}>{g.label}</button>
          ))}
        </div>

        {shown.map(g => (
          <div key={g.type} className="research-group">
            <h3 className="research-group-title">{g.label}</h3>
            <div className="research-list">
              {papers.map((p, i) => p.type === g.type && (
                <Paper key={i} paper={p} badge={g.badge} label={g.label.replace(/s$/, '').replace('Peer-Reviewed Publication', 'Journal')}
                  open={expanded === i} onToggle={() => setExpanded(v => v === i ? null : i)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
