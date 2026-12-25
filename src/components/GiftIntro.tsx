import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useLang } from '../i18n'
import { Bunny } from '../motion'
import { doodles } from '../bunnies'

const SEEN_KEY = 'omh-unwrapped'
const DOORS_AT_MS = 1050
const OPEN_MS = 2150

function alreadyOpened() {
  try { return sessionStorage.getItem(SEEN_KEY) === '1' } catch { return false }
}

/** Hand-drawn bow in the same outline style as the rabbits. */
function Bow() {
  return <svg aria-hidden="true" viewBox="0 0 220 160" className="block w-full overflow-visible" stroke="#5c3f34" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
    <g className="bow-tail bow-tail-l"><path d="M104 78c-8 22-20 42-34 68l18-6 4 14c10-28 18-50 20-74Z" fill="#c98585" /></g>
    <g className="bow-tail bow-tail-r"><path d="M116 78c8 22 22 44 34 70l-18-6-4 12c-10-28-18-50-20-74Z" fill="#c98585" /></g>
    <g className="bow-loop bow-loop-l">
      <path d="M110 70C80 30 20 20 22 55c2 33 58 37 88 15Z" fill="#d89b9b" />
      <path d="M102 67C80 50 50 44 38 56" fill="none" stroke="#b47373" strokeWidth="2.4" />
    </g>
    <g className="bow-loop bow-loop-r">
      <path d="M110 70c30-40 90-50 88-15-2 33-58 37-88 15Z" fill="#d89b9b" />
      <path d="M118 67c22-17 52-23 64-11" fill="none" stroke="#b47373" strokeWidth="2.4" />
    </g>
    <g className="bow-knot">
      <rect x="97" y="57" width="26" height="27" rx="10" fill="#c98585" />
      <path d="M104 64q6-3 12 0" fill="none" stroke="#f0c4bd" strokeWidth="2" />
    </g>
  </svg>
}

type Piece = { kind: 'img' | 'petal'; src?: string; color?: string; size: number; dx: number; dy: number; r: number; delay: number }

/** A deterministic burst of petals and little doodles that spills out of the knot. */
const pieces: Piece[] = Array.from({ length: 26 }, (_, i) => {
  const angle = (i / 26) * Math.PI * 2 + ((i * 37) % 11) / 20
  const dist = 130 + ((i * 53) % 190)
  const art = [doodles.heart, doodles.star, doodles.flower][i % 3]
  const isImg = i % 3 === 0
  return {
    kind: isImg ? 'img' : 'petal',
    src: isImg ? art.src : undefined,
    color: ['#d89b9b', '#f5d9b8', '#a9b99b', '#e8b4a6', '#c99a68'][i % 5],
    size: isImg ? 22 + (i % 4) * 4 : 9 + (i % 5) * 2,
    dx: Math.round(Math.cos(angle) * dist),
    dy: Math.round(Math.sin(angle) * dist * 0.8),
    r: ((i * 71) % 300) - 150,
    delay: ((i * 17) % 12) / 100,
  }
})

/** Wrapped-gift intro: tap, click or press any key to untie the ribbon and open the site. */
export default function GiftIntro() {
  const { t } = useLang()
  const [state, setState] = useState<'closed' | 'opening' | 'done'>(() => (alreadyOpened() ? 'done' : 'closed'))
  const trigger = useRef<HTMLButtonElement>(null)
  const opened = useRef(false)

  // Lock scrolling and keep the site slightly tucked in until the paper opens.
  useEffect(() => {
    if (state === 'done') return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    root.classList.add('gift-wrapped')
    return () => { root.style.overflow = ''; root.classList.remove('gift-wrapped') }
  }, [state])

  useEffect(() => {
    if (state !== 'closed') return
    trigger.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      event.preventDefault()
      open()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [state])

  function open() {
    if (opened.current) return
    opened.current = true
    try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* storage unavailable */ }
    setState('opening')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setTimeout(() => setState('done'), 250); return }
    setTimeout(() => document.documentElement.classList.remove('gift-wrapped'), DOORS_AT_MS)
    setTimeout(() => setState('done'), OPEN_MS)
  }

  if (state === 'done') return null

  return <div role="dialog" aria-modal="true" aria-label={t('Hoş geldin', 'Welcome')} data-state={state} className="gift fixed inset-0 z-[60]">
    <div className="gift-panel gift-panel-l" aria-hidden="true" />
    <div className="gift-panel gift-panel-r" aria-hidden="true" />

    <div className="gift-ribbons" aria-hidden="true">
      <span className="rib rib-h rib-l" /><span className="rib rib-h rib-r" />
      <span className="rib rib-v rib-t" /><span className="rib rib-v rib-b" />
    </div>

    <span className="gift-glow" aria-hidden="true" />

    <div className="gift-bow-wrap pointer-events-none absolute top-1/2 left-1/2 w-[210px] sm:w-[290px]" aria-hidden="true">
      <div className="gift-bow"><Bow /></div>
      <div className="gift-tag absolute top-[52%] left-[56%] w-[150px] sm:w-[170px]">
        <svg viewBox="0 0 40 60" className="absolute -top-[46px] left-[22px] h-[56px] w-[30px] overflow-visible" fill="none" stroke="#8a6a58" strokeWidth="1.6" strokeLinecap="round"><path d="M2 2c10 14 16 30 14 54" /></svg>
        <div className="relative rounded-[14px_14px_18px_18px] border-[2.5px] border-[#5c3f34] bg-[#fbf1e1] px-4 pt-6 pb-4 text-center shadow-[0_4px_0_rgb(73_51_41/0.15)]">
          <span className="absolute top-2 left-1/2 size-3 -translate-x-1/2 rounded-full border-2 border-[#5c3f34] bg-[#f5ead5]" />
          <span className="relative mx-auto block w-[44px]">
            <Bunny name="faceHappy" decorative eager className="tag-face tag-face-calm" />
            <Bunny name="faceLaugh" decorative eager className="tag-face tag-face-laugh absolute inset-0" />
          </span>
          <p className="mt-1 font-display text-[19px] leading-none font-bold tracking-[-.05em] text-ink">one more hoop<span className="text-russet">.</span></p>
          <p className="mt-1.5 font-note text-[17px] leading-none font-semibold text-russet">{t('sana küçük bir dünya', 'a small world for you')}</p>
        </div>
      </div>
    </div>

    <div className="gift-burst pointer-events-none absolute top-1/2 left-1/2" aria-hidden="true">
      {state === 'opening' && pieces.map((piece, i) => <span key={i} className="gift-piece" style={{ '--dx': `${piece.dx}px`, '--dy': `${piece.dy}px`, '--r': `${piece.r}deg`, '--pd': `${piece.delay}s`, width: piece.size, height: piece.size } as CSSProperties}>
        {piece.kind === 'img' ? <img src={piece.src} alt="" className="block size-full object-contain" /> : <span className="gift-petal" style={{ background: piece.color }} />}
      </span>)}
    </div>

    <p className="gift-hint pointer-events-none absolute inset-x-0 bottom-[9%] text-center font-note text-[22px] font-semibold text-russet sm:text-[25px]" aria-hidden="true">
      <span className="hidden sm:inline">{t('açmak için tıkla ya da bir tuşa bas', 'click or press any key to open')}</span>
      <span className="sm:hidden">{t('açmak için dokun', 'tap to open')}</span>
    </p>

    <button ref={trigger} type="button" onClick={open} disabled={state !== 'closed'} className="absolute inset-0 z-10 cursor-pointer focus:outline-none" aria-label={t('Kurdeleyi çöz ve siteyi aç', 'Untie the ribbon and open the site')} />
  </div>
}
