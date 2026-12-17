import { useEffect, useRef } from 'react'

// Fades elements with class "reveal" in as they scroll into view.
export default function useReveal(threshold = 0.08) {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [threshold])
  return ref
}
