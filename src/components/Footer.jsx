import { site } from '../content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} <a href="#hero">{site.name}</a> · University of Florida · Last updated {site.lastUpdated}
        </p>
      </div>
    </footer>
  )
}
