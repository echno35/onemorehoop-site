import { useEffect, useLayoutEffect, useState, type CSSProperties } from 'react'
import { useLang } from './i18n'
import { bunnies, doodles, type BunnyArt, type BunnyName, type DoodleName } from './bunnies'

const pct = (value: number, total: number) => `${(value / total) * 100}%`
const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** A brand rabbit. Blinks and flicks its ears when the registry provides hints. */
export function Bunny({ name, className = '', decorative = false, eager = false, delay = 0 }: { name: BunnyName; className?: string; decorative?: boolean; eager?: boolean; delay?: number }) {
  const art: BunnyArt = bunnies[name]
  const { lang } = useLang()
  const { width: w, height: h, ears } = art
  const shared = { src: art.src, width: w, height: h, loading: eager ? 'eager' : 'lazy', decoding: 'async', draggable: false } as const
  return <span className={`bunny ${className}`} style={{ '--bunny-delay': `${delay}s` } as CSSProperties}>
    <img {...shared} alt={decorative ? '' : art.alt[lang]} className="block h-auto w-full" style={ears ? { clipPath: `inset(${pct(ears.cut, h)} 0 0 0)` } : undefined} />
    {ears && <>
      <img {...shared} alt="" aria-hidden="true" className="bunny-ear" style={{ clipPath: `inset(0 ${pct(w - ears.split, w)} ${pct(h - ears.cut - 1, h)} 0)`, transformOrigin: `50% ${pct(ears.cut, h)}` }} />
      <img {...shared} alt="" aria-hidden="true" className="bunny-ear bunny-ear-right" style={{ clipPath: `inset(0 0 ${pct(h - ears.cut - 1, h)} ${pct(ears.split, w)})`, transformOrigin: `50% ${pct(ears.cut, h)}` }} />
    </>}
    {art.eyes?.map(([x1, y1, x2, y2]) => <span key={x1} aria-hidden="true" className="bunny-lid" style={{ left: pct(x1 - 3, w), top: pct(y1 - 3, h), width: pct(x2 - x1 + 6, w), height: pct(y2 - y1 + 6, h) }} />)}
  </span>
}

type DoodleMotion = 'sway' | 'twinkle' | 'float'

/** A small decorative drawing: drifts with scroll (`depth`) and shies away from the cursor. */
export function Doodle({ name, className = '', motion = 'sway', depth = 0.05, delay = 0, pop = false, revealDelay = 0 }: { name: DoodleName; className?: string; motion?: DoodleMotion; depth?: number; delay?: number; pop?: boolean; revealDelay?: number }) {
  const art = doodles[name]
  return <span aria-hidden="true" data-depth={depth} data-reveal={pop ? 'pop' : undefined} className={`doodle ${className}`} style={{ '--d': `${revealDelay}s` } as CSSProperties}>
    <span data-nudge className="block">
      <img src={art.src} width={art.width} height={art.height} alt="" loading="lazy" decoding="async" draggable={false} className={`block h-auto w-full doodle-${motion}`} style={{ animationDelay: `${delay}s` }} />
    </span>
  </span>
}

export function Paw({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" data-reveal="pop" className={className} style={style} fill="#8f4e43" fillOpacity=".42">
    <ellipse cx="12" cy="15.5" rx="5.2" ry="4.4" /><ellipse cx="5.6" cy="9.6" rx="2" ry="2.5" transform="rotate(-18 5.6 9.6)" /><ellipse cx="10" cy="6.3" rx="2" ry="2.6" /><ellipse cx="14.6" cy="6.5" rx="2" ry="2.6" /><ellipse cx="18.6" cy="10" rx="2" ry="2.5" transform="rotate(18 18.6 10)" />
  </svg>
}

/** Staggered scroll reveals, gentle doodle parallax, and cursor-shy doodles. */
export function useSiteMotion(pageKey: string) {
  useLayoutEffect(() => {
    if (prefersReducedMotion() || document.hidden || !('IntersectionObserver' in window)) return
    const root = document.documentElement
    root.classList.add('reveal-ready')
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target) }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el))

    // Parallax: offset each doodle by its distance from the viewport centre.
    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]')).map(el => ({ el, depth: Number(el.dataset.depth), center: 0 }))
    const measure = () => {
      for (const layer of layers) {
        let top = 0
        for (let node: HTMLElement | null = layer.el; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop
        layer.center = top + layer.el.offsetHeight / 2
      }
    }
    let scrollFrame = 0
    const paint = () => {
      scrollFrame = 0
      const mid = scrollY + innerHeight / 2
      for (const { el, depth, center } of layers) {
        if (Math.abs(center - mid) > innerHeight * 1.2) continue
        el.style.translate = `0 ${Math.max(-36, Math.min(36, (center - mid) * depth)).toFixed(1)}px`
      }
    }
    const onScroll = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(paint) }
    const onResize = () => { measure(); onScroll() }
    measure(); paint()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onResize)

    // Cursor: doodles near the pointer lean away a little.
    const nudges = Array.from(document.querySelectorAll<HTMLElement>('[data-nudge]'))
    let px = -999, py = -999, moveFrame = 0
    const nudge = () => {
      moveFrame = 0
      for (const el of nudges) {
        const r = el.getBoundingClientRect()
        const dx = r.left + r.width / 2 - px, dy = r.top + r.height / 2 - py
        const d = Math.hypot(dx, dy), reach = 150
        if (d < reach && d > 0) {
          const f = (1 - d / reach) * 11
          el.style.transform = `translate(${((dx / d) * f).toFixed(1)}px, ${((dy / d) * f).toFixed(1)}px) rotate(${((dx / d) * f).toFixed(1)}deg)`
        } else if (el.style.transform) el.style.transform = ''
      }
    }
    const onMove = (event: PointerEvent) => { px = event.clientX; py = event.clientY; if (!moveFrame) moveFrame = requestAnimationFrame(nudge) }
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
    if (finePointer) addEventListener('pointermove', onMove, { passive: true })

    return () => {
      io.disconnect()
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onResize)
      removeEventListener('pointermove', onMove)
      cancelAnimationFrame(scrollFrame)
      cancelAnimationFrame(moveFrame)
      root.classList.remove('reveal-ready')
    }
  }, [pageKey])
}

/** A tiny rabbit hops along the bottom edge once per page, after the visitor scrolls a little way down. */
export function HopAcross({ pageKey }: { pageKey: string }) {
  const [run, setRun] = useState(false)
  useEffect(() => {
    setRun(false)
    if (prefersReducedMotion()) return
    const onScroll = () => {
      if (scrollY < Math.min(900, document.documentElement.scrollHeight * 0.3)) return
      removeEventListener('scroll', onScroll)
      setRun(true)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [pageKey])
  if (!run) return null
  const art = bunnies.side
  return <div aria-hidden="true" className="hop-across" onAnimationEnd={event => { if (event.target === event.currentTarget) setRun(false) }}>
    <div className="hop-bounce"><img src={art.src} width={art.width} height={art.height} alt="" className="block h-auto w-full" /></div>
    <span className="hop-shadow" />
  </div>
}
