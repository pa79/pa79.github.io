import { news } from '../content'
import useReveal from './useReveal'

export default function News() {
  const ref = useReveal()
  if (!news.length) return null
  return (
    <section id="news" ref={ref}>
      <div className="container">
        <div className="news-box reveal">
          <span className="section-label">Latest News</span>
          <ul className="news-list">
            {news.slice(0, 6).map((n, i) => (
              <li key={i}><span className="news-date">{n.date}</span><span className="news-text">{n.text}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
