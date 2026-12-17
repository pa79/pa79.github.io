import { useEffect, useRef, useState } from 'react'
import { story, storyIntro } from '../content'

/* ---------- drawn illustrations ---------- */
function Mountains() {
  return (
    <svg viewBox="0 0 400 260" className="story-art" role="img" aria-label="Annapurna range and Phewa Lake at sunrise">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2d4a" /><stop offset="0.55" stopColor="#c87f5a" /><stop offset="1" stopColor="#f2c98a" />
        </linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d6f8f" /><stop offset="1" stopColor="#13243e" />
        </linearGradient>
      </defs>
      <rect width="400" height="170" fill="url(#sky)" />
      <circle cx="300" cy="120" r="18" fill="#ffe2a8" className="story-sun" />
      <g className="story-cloud"><ellipse cx="80" cy="45" rx="34" ry="8" fill="#fff" opacity="0.35" /><ellipse cx="105" cy="40" rx="22" ry="7" fill="#fff" opacity="0.3" /></g>
      {/* back range */}
      <path d="M0 150 L40 112 L75 128 L120 88 L150 110 L185 70 L205 92 L240 60 L265 95 L300 78 L340 108 L370 90 L400 115 L400 170 L0 170Z" fill="#5b6e8c" opacity="0.75" />
      {/* Machhapuchhre, the Fishtail */}
      <path d="M120 170 L190 72 L200 48 L206 66 L214 40 L226 80 L300 170Z" fill="#eef2f8" />
      <path d="M200 48 L206 66 L214 40 L226 80 L238 100 L214 92 L206 84 L192 96 L190 72Z" fill="#ffffff" />
      <path d="M190 72 L170 120 L200 98Z M226 80 L250 125 L222 104Z" fill="#c8d3e3" />
      {/* foothills */}
      <path d="M0 170 L0 140 Q60 120 120 145 T240 140 T400 138 L400 170Z" fill="#1f4a3d" />
      {/* Phewa Lake with reflection */}
      <rect y="170" width="400" height="90" fill="url(#lake)" />
      <path d="M150 172 L196 220 L204 236 L214 214 L250 172Z" fill="#eef2f8" opacity="0.18" />
      <g className="story-boat"><path d="M60 205 L95 205 L88 212 L67 212Z" fill="#c8a96e" /><line x1="78" y1="205" x2="78" y2="190" stroke="#c8a96e" strokeWidth="1.5" /></g>
      <path d="M0 190 H400 M0 215 H400 M0 240 H400" stroke="#ffffff" strokeOpacity="0.08" />
    </svg>
  )
}

function Fields() {
  return (
    <svg viewBox="0 0 400 260" className="story-art" role="img" aria-label="Terraced farm fields">
      <rect width="400" height="260" fill="#f4ead6" />
      <circle cx="320" cy="60" r="26" fill="#f2c98a" className="story-sun" />
      <path d="M0 110 Q100 70 200 100 T400 90 V260 H0Z" fill="#8fb36a" />
      <path d="M0 140 Q100 105 200 132 T400 122 V260 H0Z" fill="#6f9a4f" />
      <path d="M0 172 Q100 140 200 165 T400 156 V260 H0Z" fill="#577f3b" />
      <path d="M0 205 Q100 178 200 200 T400 192 V260 H0Z" fill="#43682c" />
      <path d="M0 236 Q100 214 200 233 T400 226 V260 H0Z" fill="#33541f" />
      {[60, 110, 160, 210, 260, 310, 350].map((x, i) => (
        <g key={x} className="story-sprout" style={{ animationDelay: `${i * 0.15}s` }}>
          <line x1={x} y1={200 - (i % 3) * 30} x2={x} y2={186 - (i % 3) * 30} stroke="#d8f0b0" strokeWidth="2" />
          <ellipse cx={x - 4} cy={188 - (i % 3) * 30} rx="5" ry="2.5" fill="#d8f0b0" />
          <ellipse cx={x + 4} cy={186 - (i % 3) * 30} rx="5" ry="2.5" fill="#d8f0b0" />
        </g>
      ))}
    </svg>
  )
}

function Plane() {
  return (
    <svg viewBox="0 0 400 260" className="story-art" role="img" aria-label="Airplane flying above the clouds">
      <defs>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1628" /><stop offset="1" stopColor="#2d5f8f" /></linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#sky2)" />
      {[[40, 30], [120, 60], [330, 40], [260, 20], [370, 90], [80, 100]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.4" fill="#fff" opacity="0.7" />)}
      <path d="M20 200 Q200 40 380 150" stroke="#c8a96e" strokeWidth="2" strokeDasharray="6 8" fill="none" className="story-dash" />
      <g className="story-plane-fly">
        <path d="M0 0 L26 -4 L34 -14 L39 -14 L35 -3 L48 -2 Q54 0 48 2 L35 3 L39 14 L34 14 L26 4 L0 0Z" fill="#f0f4fa" transform="translate(180 96) rotate(-8)" />
      </g>
      <g className="story-cloud" opacity="0.9">
        <ellipse cx="90" cy="215" rx="70" ry="22" fill="#e2e8f4" /><ellipse cx="150" cy="225" rx="60" ry="20" fill="#f0f4fa" />
        <ellipse cx="300" cy="222" rx="80" ry="24" fill="#e2e8f4" /><ellipse cx="360" cy="232" rx="50" ry="18" fill="#f0f4fa" />
      </g>
    </svg>
  )
}

const ART = { mountains: Mountains, fields: Fields, plane: Plane }

/* ---------- animated counter ---------- */
function Counter({ to, format, run }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf, start
    const step = (t) => {
      start ??= t
      const p = Math.min((t - start) / 1600, 1)
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run, to])
  return <>{format ? v.toLocaleString() : v}</>
}

/* ---------- route map ---------- */
const ROUTE = 'M820 150 C 640 -10, 330 -10, 200 105 Q 196 140, 214 168'

function RouteMap({ run }) {
  const [a, b, c] = storyIntro.route
  const motion = useRef(null)
  useEffect(() => { if (run) motion.current?.beginElement?.() }, [run])
  return (
    <div className={`story-map${run ? ' run' : ''}`}>
      <svg viewBox="0 0 1000 240" role="img" aria-label={`Route from ${a} to ${b} to ${c}`}>
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="rgba(200,169,110,0.18)" /></pattern>
        </defs>
        <rect width="1000" height="240" fill="url(#dots)" />
        <path d={ROUTE} className="story-route-bg" />
        <path d={ROUTE} className="story-route" pathLength="1" />
        {[[820, 150, a, 'end'], [200, 105, b, 'end'], [214, 168, c, 'start']].map(([x, y, label, anchor], i) => (
          <g key={label} className="story-pin" style={{ animationDelay: `${[0, 1.9, 2.5][i]}s` }}>
            <circle cx={x} cy={y} r="14" className="story-pin-pulse" />
            <circle cx={x} cy={y} r="6" fill="#c8a96e" />
            <text x={anchor === 'end' ? x - 16 : x + 16} y={y + 5} textAnchor={anchor} className="story-pin-label">{label}</text>
          </g>
        ))}
        <text x="510" y="52" textAnchor="middle" className="story-route-km">≈ 13,000 km</text>
        <g className="story-map-plane">
          <path d="M-14 0 L4 -3 L9 -11 L13 -11 L10 -2 L18 -1 Q22 0 18 1 L10 2 L13 11 L9 11 L4 3 Z" fill="#ffffff" />
          <animateMotion ref={motion} dur="2.6s" begin="indefinite" fill="freeze" rotate="auto" path={ROUTE} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.42 0 0.58 1" />
        </g>
      </svg>
    </div>
  )
}

/* ---------- section ---------- */
export default function Story() {
  const ref = useRef(null)
  const lineRef = useRef(null)
  const [mapOn, setMapOn] = useState(false)

  useEffect(() => {
    const root = ref.current
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (!e.isIntersecting) return
        e.target.classList.add('visible')
        if (e.target.classList.contains('story-top')) setMapOn(true)
      }),
      { threshold: 0.2 }
    )
    root.querySelectorAll('.reveal, .story-chapter, .story-top').forEach(el => io.observe(el))

    // Timeline line fills as you scroll through the chapters.
    const onScroll = () => {
      const tl = root.querySelector('.story-timeline')
      if (!tl || !lineRef.current) return
      const r = tl.getBoundingClientRect()
      const p = Math.min(Math.max((window.innerHeight * 0.6 - r.top) / r.height, 0), 1)
      lineRef.current.style.transform = `scaleY(${p})`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <section id="story" ref={ref}>
      <div className="container">
        <div className="story-top">
          <div className="story-head reveal">
            <span className="section-label">My Story</span>
            <h2 className="section-title">{storyIntro.title}</h2>
            <p className="story-sub">{storyIntro.subtitle}</p>
          </div>
          <RouteMap run={mapOn} />
          <div className="story-stats">
            {storyIntro.stats.map(s => (
              <div key={s.label} className="story-stat">
                <div className="story-stat-num"><Counter to={s.num} format={s.format} run={mapOn} />{s.suffix}</div>
                <div className="story-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="story-timeline">
          <div className="story-line"><div className="story-line-fill" ref={lineRef} /></div>
          {story.map((c, i) => {
            const Art = ART[c.art]
            const hasVisual = (c.photos && c.photos.length > 0) || Art
            return (
              <article key={i} className={`story-chapter${i % 2 ? ' flip' : ''}${hasVisual ? '' : ' text-only'}`}>
                <div className="story-dot" />
                <div className="story-text">
                  <div className="story-when">{c.when}</div>
                  <div className="story-place">{c.place}</div>
                  <h3 className="story-title">{c.title}</h3>
                  <p>{c.text}</p>
                </div>
                {hasVisual && (
                  <div className="story-visual">
                    {c.photos && c.photos.length > 0 ? (
                      <div className={`story-photos n${Math.min(c.photos.length, 3)}`}>
                        {c.photos.map(p => (
                          <figure key={p.src} className={p.fit === 'contain' ? 'contain' : ''}>
                            <img src={p.src} alt={p.caption} loading="lazy" />
                            {(p.caption || p.credit) && (
                              <figcaption>
                                {p.caption}
                                {p.credit && (
                                  <span className="story-credit">
                                    Photo: {p.creditUrl ? <a href={p.creditUrl} target="_blank" rel="noopener noreferrer">{p.credit}</a> : p.credit}
                                  </span>
                                )}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    ) : <Art />}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
