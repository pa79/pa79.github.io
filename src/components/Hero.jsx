import { site, profile, cvFiles, links } from '../content'
import { LinkedInIcon, GitHubIcon, ScholarIcon, EmailIcon, DownloadIcon } from './Icons'

const socials = [
  { label: 'LinkedIn', href: links.linkedin, icon: <LinkedInIcon /> },
  { label: 'GitHub', href: links.github, icon: <GitHubIcon /> },
  { label: 'Google Scholar', href: links.scholar, icon: <ScholarIcon /> },
  { label: 'Email', href: `mailto:${profile.email}`, icon: <EmailIcon /> },
]

export default function Hero() {
  const go = (id) => (e) => { e.preventDefault(); document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const [first, ...rest] = site.name.split(' ')

  return (
    <section id="hero">
      <div className="hero-orbs">
        <div className="hero-orb hero-orb-1" /><div className="hero-orb hero-orb-2" /><div className="hero-orb hero-orb-3" />
      </div>
      <div className="hero-grid-overlay" />

      <div className="container">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge"><span className="hero-badge-dot" />{profile.badge}</div>
            {profile.jobMarket && <div className="hero-jobmarket">{profile.jobMarket}</div>}

            <h1 className="hero-name">{first}<br /><span className="hero-name-accent">{rest.join(' ')}</span></h1>

            <p className="hero-title">
              <strong>{profile.title}</strong><br />
              {profile.location} · {profile.email}
            </p>

            <p className="hero-bio">{profile.bio}</p>

            <div className="hero-ctas">
              <a href={cvFiles.academic} className="btn btn-gold" target="_blank" rel="noopener noreferrer"><DownloadIcon />Academic CV</a>
              <a href={cvFiles.industry} className="btn btn-gold" target="_blank" rel="noopener noreferrer"><DownloadIcon />Industry Resume</a>
              <a href="#research" className="btn btn-ghost" onClick={go('#research')}>Research</a>
              <a href="#projects" className="btn btn-ghost" onClick={go('#projects')}>Projects</a>
            </div>

            <p className="hero-status">{profile.phdExpected} · {profile.workStatus}</p>

            <div className="hero-divider" />
            <div className="hero-socials">
              <span className="hero-socials-label">Connect</span>
              {socials.map(s => (
                <a key={s.label} href={s.href} className="social-icon-link" target="_blank" rel="noopener noreferrer" title={s.label} aria-label={s.label}>{s.icon}</a>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-frame">
              <div className="hero-photo-glow" /><div className="hero-photo-ring-outer" /><div className="hero-photo-ring-inner" />
              <img src={profile.photo} alt={site.name} className="hero-photo" />
              <div className="hero-info-card">
                {profile.stats.map(s => (
                  <div key={s.label} className="hero-info-stat">
                    <div className="hero-info-num">{s.num}</div>
                    <div className="hero-info-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
