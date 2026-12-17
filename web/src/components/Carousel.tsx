import { Children, useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useI18n } from '../i18n'

interface Props {
  /** Accessible name of the carousel, e.g. the section title. */
  label: string
  children: ReactNode
}

/**
 * Swipeable, keyboard-friendly carousel built on native CSS scroll-snap:
 * touch swipe and trackpad scrolling work without any library, and the arrows,
 * dots and arrow keys just scroll the same track. No autoplay on purpose, so
 * visitors are never moved around without asking. Smooth animation is turned
 * off for visitors who prefer reduced motion.
 */
export default function Carousel({ label, children }: Props) {
  const { content } = useI18n()
  const t = content.ui.carousel
  const slides = Children.toArray(children)
  const trackRef = useRef<HTMLUListElement>(null)
  const frame = useRef(0)
  const [active, setActive] = useState(0)

  const scrollBehavior = (): ScrollBehavior =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

  const goTo = useCallback((index: number) => {
    const track = trackRef.current
    const slide = track?.children[index] as HTMLElement | undefined
    if (!track || !slide) return
    track.scrollTo({ left: slide.offsetLeft, behavior: scrollBehavior() })
  }, [])

  // Work out which slide is currently snapped, whether the user swiped or clicked.
  const onScroll = () => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const track = trackRef.current
      if (!track) return
      let nearest = 0
      let best = Infinity
      Array.from(track.children).forEach((child, i) => {
        const distance = Math.abs((child as HTMLElement).offsetLeft - track.scrollLeft)
        if (distance < best) {
          best = distance
          nearest = i
        }
      })
      setActive(nearest)
    })
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' && active < slides.length - 1) {
      e.preventDefault()
      goTo(active + 1)
    } else if (e.key === 'ArrowLeft' && active > 0) {
      e.preventDefault()
      goTo(active - 1)
    }
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        className="carousel-track"
        ref={trackRef}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
      >
        {slides.map((slide, i) => (
          <li
            key={i}
            className={`carousel-slide${i === active ? ' is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={t.slideOf.replace('{n}', String(i + 1)).replace('{total}', String(slides.length))}
          >
            {slide}
          </li>
        ))}
      </ul>

      {slides.length > 1 && (
        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-btn"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label={t.previous}
          >
            ←
          </button>
          <div className="carousel-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`carousel-dot${i === active ? ' is-active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={t.goTo.replace('{n}', String(i + 1))}
                aria-current={i === active}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-btn"
            onClick={() => goTo(active + 1)}
            disabled={active === slides.length - 1}
            aria-label={t.next}
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}
