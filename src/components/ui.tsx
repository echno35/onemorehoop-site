import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Bunny } from '../motion'
import { foods, type BunnyName } from '../bunnies'
import { categoryNames, devlog, studio, type Artwork, type SketchEntry } from '../content'
import { useLang } from '../i18n'
import { Restaurant, Sketch } from './art'

export const textLink = 'inline-flex min-h-11 items-center gap-2 rounded-sm text-[14px] font-semibold transition-colors hover:text-[#87483d]'
export const pill = 'squish inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-paper transition-colors hover:bg-[#713f35]'
export const ghostPill = 'squish inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#c9ae92] px-6 py-3 text-[14px] font-semibold transition-colors hover:bg-[#f2e3d0]'
export const discordPill = 'squish inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#a8b395] bg-[#e3e8d6] px-5 py-3 text-[14px] font-semibold text-[#3f4d35] transition-colors hover:bg-[#d6dec5]'

export function DiscordIcon({ className = 'size-[18px]' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.3 18.3 0 0 0-5.5 0 12.6 12.6 0 0 0-.61-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06c0 .02.01.04.03.05a19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .09.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42Z" /></svg>
}

export const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

/** Per-page title and description (React 19 hoists these into <head>). */
export function Meta({ title, description }: { title?: string; description: string }) {
  const { t } = useLang()
  return <>
    <title>{title ? `${title} — ${studio.name}` : `${studio.name} — ${t('Bağımsız Oyun Stüdyosu', 'Independent Game Studio')}`}</title>
    <meta name="description" content={description} />
  </>
}

export function SectionLabel({ children, align = 'center' }: { children: string; align?: 'center' | 'start' }) {
  return <p className={`flex items-center gap-3 text-[14px] font-bold tracking-[.18em] text-russet uppercase ${align === 'center' ? 'justify-center' : 'justify-center md:justify-start'}`}><span aria-hidden="true" className="text-[16px] leading-none">✦</span>{children}<span aria-hidden="true" className="text-[16px] leading-none">✦</span></p>
}

export function Dot({ mark = '.' }: { mark?: string }) {
  return <span className="text-russet">{mark}</span>
}

/** Opening block for inner pages: label, large title, intro, and a resident rabbit. */
export function PageHeader({ label, title, intro, bunny, bunnyAlt = false, children }: { label: string; title: string; intro: string; bunny: BunnyName; bunnyAlt?: boolean; children?: ReactNode }) {
  return <section className="relative px-6 pt-12 pb-12 sm:px-10 md:pt-16 md:pb-16">
    <div className="mx-auto grid max-w-[1160px] items-end gap-8 md:grid-cols-[1fr_auto]">
      <div className="text-center md:text-left motion-safe:animate-[arrive_.6s_ease-out_both]">
        <SectionLabel align="start">{label}</SectionLabel>
        <h1 className="mt-3 font-display text-[clamp(3rem,7.5vw,6.2rem)] leading-[.9] font-[750] tracking-[-.055em]">{title}<Dot /></h1>
        <p className="mx-auto mt-5 max-w-[540px] text-[17px] leading-[1.75] text-muted md:mx-0">{intro}</p>
        {children}
      </div>
      <div className="relative mx-auto w-[150px] md:mr-6 md:w-[190px] motion-safe:animate-[arrive_.8s_ease-out_both]">
        <span aria-hidden="true" className={`absolute inset-x-[-18%] top-[18%] bottom-[-6%] -z-10 rounded-[50%_46%_52%_48%/58%_52%_48%_42%] ${bunnyAlt ? 'bg-[#dfe5d2]' : 'bg-[#efd5c8]'}`} />
        <Bunny name={bunny} eager delay={0.8} />
      </div>
    </div>
  </section>
}

/** A food illustration that sits slightly lifted and bobs on hover. */
export function FoodImage({ name, className = '' }: { name: keyof typeof foods; className?: string }) {
  const { tx } = useLang()
  const art = foods[name]
  return <span className={`flex h-full items-center justify-center p-[5%] ${className}`}>
    <img src={art.src} width={art.width} height={art.height} alt={tx(art.alt)} loading="lazy" decoding="async" className="food-img h-full w-auto max-w-full object-contain" />
  </span>
}

export function ArtworkView({ art }: { art: Artwork }) {
  if (art.kind === 'sketch') return <Sketch variant={art.variant} />
  if (art.kind === 'scene') return <Restaurant night={art.night} />
  if (art.kind === 'image') return <FoodImage name={art.name} />
  return <span className="flex h-full items-center justify-center py-[6%]"><Bunny name={art.name} decorative delay={1.5} className="h-full w-auto [&_img]:h-full [&_img]:w-auto" /></span>
}

const tilts = ['md:-rotate-2', 'md:rotate-1', 'md:rotate-2', 'md:-rotate-1']

/** A taped polaroid from the sketchbook. */
export function SketchCard({ entry, index, onOpen }: { entry: SketchEntry; index: number; onOpen: (entry: SketchEntry, trigger: HTMLButtonElement) => void }) {
  const { tx } = useLang()
  return <button type="button" onClick={event => onOpen(entry, event.currentTarget)} className={`${tilts[index % tilts.length]} press group relative block w-full rounded-[5px] border border-[#d5c5ad] bg-[#fcf1df] p-3 text-left shadow-[1px_5px_0_#63744c23] hover:shadow-[2px_16px_26px_-12px_rgb(73_51_41/0.38)] motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.035] motion-safe:hover:rotate-0`}>
    <span aria-hidden="true" className="absolute top-[-9px] left-[38%] z-10 h-[21px] w-[24%] -rotate-6 bg-[#d8b884]/65" />
    <span className={`${entry.color} block aspect-[1.5] overflow-hidden rounded-[2px]`}><ArtworkView art={entry.art} /></span>
    <span className="flex min-h-12 items-center justify-between gap-2 px-1 pt-2.5 font-display text-[clamp(1.1rem,2vw,1.45rem)] font-semibold tracking-tight">{tx(entry.name)}<span className="shrink-0 font-body text-[12px] text-russet">{tx(categoryNames[entry.category])} ↗</span></span>
  </button>
}

/** Modal for a single sketch. Native <dialog> handles focus trapping, Esc, and focus return. */
export function SketchDialog({ entry, onClose }: { entry: SketchEntry | null; onClose: () => void }) {
  const { t, tx } = useLang()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (entry && !ref.current?.open) ref.current?.showModal()
  }, [entry])
  return <dialog ref={ref} aria-labelledby="sketch-title" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[670px] overflow-y-auto rounded-[25px] border border-[#c9ae92] bg-paper text-ink shadow-2xl backdrop:bg-[#34251dda]">
    {entry && <div className="p-5 sm:p-8">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold tracking-[.14em] text-russet uppercase">{tx(categoryNames[entry.category])}</p>
          <h2 id="sketch-title" className="font-display text-[clamp(1.9rem,5vw,2.9rem)] leading-tight font-bold tracking-tight">{tx(entry.name)}</h2>
        </div>
        <button type="button" autoFocus aria-label={t('Pencereyi kapat', 'Close dialog')} onClick={() => ref.current?.close()} className="squish grid size-11 shrink-0 place-items-center rounded-full border border-[#c9ae92] text-2xl hover:bg-[#f0dfcb]">×</button>
      </div>
      <div className={`${entry.color} aspect-[1.7] overflow-hidden rounded-xl`}><ArtworkView art={entry.art} /></div>
      <p className="mt-4 text-[16px] leading-relaxed text-muted">{tx(entry.note)}</p>
    </div>}
  </dialog>
}

/** Development diary: a ruled-notebook list, deliberately unlike the cards elsewhere. */
export function DevlogList({ limit }: { limit?: number }) {
  const { lang, tx } = useLang()
  const dateFormat = new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return <ol className="border-t border-dashed border-[#cdb89c]">
    {devlog.slice(0, limit).map((entry, i) => <li key={entry.date} data-reveal style={delay(i * 0.08)} className="grid gap-x-8 gap-y-1 border-b border-dashed border-[#cdb89c] py-5 sm:grid-cols-[150px_1fr]">
      <div className="flex items-center gap-3 sm:block">
        <time dateTime={entry.date} className="font-note text-[21px] leading-none font-semibold text-russet">{dateFormat.format(new Date(entry.date))}</time>
        <span className="text-[11px] font-bold tracking-[.14em] text-muted uppercase sm:mt-2 sm:block">{tx(entry.tag)}</span>
      </div>
      <div>
        <h3 className="font-display text-[22px] leading-tight font-semibold tracking-tight">{tx(entry.title)}</h3>
        <p className="mt-1 text-[16px] leading-relaxed text-muted">{tx(entry.text)}</p>
      </div>
    </li>)}
  </ol>
}

/** Closing invitation shared by several pages. */
export function ContactStrip() {
  const { t } = useLang()
  return <section className="px-6 py-14 sm:px-10 lg:py-19">
    <div data-reveal className="relative mx-auto flex max-w-[1080px] flex-col items-center gap-6 rounded-[30px] border border-[#dec0ae] bg-[#efd9cb] px-6 py-10 text-center sm:px-10 md:flex-row md:text-left">
      <Bunny name="cheer" delay={4.3} className="w-[86px] shrink-0" />
      <div className="flex-1">
        <h2 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-none font-bold tracking-[-.05em]">{t('Bir merhaba', 'Say hello')}<Dot mark="?" /></h2>
        <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-muted">{t('Oyunlarımız hakkında konuşmak, iş birliği önermek ya da sadece selam vermek istersen seni duymak isteriz.', 'Want to talk about our games, pitch a collaboration or just say hi? We’d love to hear from you.')}</p>
      </div>
      <Link to="/iletisim" className={pill}>{t('Bize yaz', 'Write to us')} <span aria-hidden="true">→</span></Link>
    </div>
  </section>
}
