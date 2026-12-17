import { profile, links, contact, cvFiles } from '../content'
import useReveal from './useReveal'
import { ArrowIcon, EmailIcon } from './Icons'

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
)

export default function Contact() {
  const ref = useReveal(0.1)
  const cards = [
    { icon: '💼', name: 'LinkedIn', handle: '/in/prabinadhikari1', href: links.linkedin },
    { icon: '💻', name: 'GitHub', handle: 'github.com/pa79', href: links.github },
    { icon: '🎓', name: 'Google Scholar', handle: 'Publications and citations', href: links.scholar },
    { icon: '📄', name: 'Academic CV', handle: 'Download PDF', href: cvFiles.academic },
    { icon: '📊', name: 'Industry Resume', handle: 'Download PDF', href: cvFiles.industry },
  ]
  return (
    <section id="contact" ref={ref}>
      <div className="container">
        <div className="contact-layout">
          <div className="contact-left reveal">
            <span className="section-label">Get in Touch</span>
            <h2 className="section-title contact-title">Let&apos;s Connect</h2>
            <p className="contact-desc">{contact.blurb}</p>
            <div className="contact-item">
              <div className="contact-icon"><EmailIcon /></div>
              <div>
                <div className="contact-detail-label">Email</div>
                <div className="contact-detail-val"><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><PinIcon /></div>
              <div>
                <div className="contact-detail-label">Office</div>
                <div className="contact-detail-val">{contact.office}<br />{contact.department}</div>
              </div>
            </div>
          </div>
          <div className="contact-right reveal reveal-delay-2">
            <div className="contact-socials-title">Find Me Online</div>
            <div className="social-cards">
              {cards.map(s => (
                <a key={s.name} href={s.href} className="social-card" target="_blank" rel="noopener noreferrer">
                  <div className="social-card-icon">{s.icon}</div>
                  <div><div className="social-card-name">{s.name}</div><div className="social-card-handle">{s.handle}</div></div>
                  <div className="social-card-arrow"><ArrowIcon /></div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
