import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Bunny, HopAcross, useSiteMotion } from '../motion'
import { game, socials, studio } from '../content'
import { useLang, type Lang } from '../i18n'
import { DiscordIcon, textLink } from './ui'

function Logo() {
  const { t } = useLang()
  return <Link to="/" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-display text-[19px] font-bold tracking-[-.03em] sm:gap-2.5 sm:text-[22px]">
    <Bunny name="faceCalm" decorative eager delay={2} className="w-[30px] sm:w-[34px]" />
    <span className="sr-only">one more hoop. {t('ana sayfa', 'home')}</span>
    <span aria-hidden="true">one more <span className="hoop-word">{'hoop'.split('').map((letter, i) => <span key={i} className={`hoop-letter${letter === 'o' ? ' hoop-o' : ''}`} style={{ animationDelay: `${0.9 + i * 0.11}s` }}>{letter}</span>)}</span><span className="text-russet">.</span></span>
  </Link>
}

/** TR | EN switch with a sliding thumb. */
function LanguageSwitch() {
  const { lang, setLang } = useLang()
  const options: [Lang, string, string][] = [['tr', 'TR', 'Türkçe'], ['en', 'EN', 'English']]
  return <div role="group" aria-label="Dil / Language" className="relative grid shrink-0 grid-cols-2 rounded-full border border-[#d9c6af] bg-[#f6ead8] p-1">
    <span aria-hidden="true" className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink shadow-[0_2px_0_#2c1f18] motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.34,1.56,.64,1)] ${lang === 'en' ? 'translate-x-full' : ''}`} />
    {options.map(([code, short, full]) => <button key={code} type="button" lang={code} aria-pressed={lang === code} aria-label={full} onClick={() => setLang(code)} className={`press relative z-[1] min-h-9 min-w-10 rounded-full px-2 text-[12px] font-bold tracking-[.08em] transition-colors ${lang === code ? 'text-paper' : 'text-muted hover:text-ink'}`}>{short}</button>)}
  </div>
}

function Footer() {
  const { t, tx } = useLang()
  const column = 'flex flex-col items-start gap-0.5'
  const heading = 'mb-2 text-[12px] font-bold tracking-[.16em] text-russet uppercase'
  return <footer className="wavy wavy-top-only bg-[#f3e8d6]/70 px-6 sm:px-10">
    <div className="mx-auto grid max-w-[1160px] gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div>
        <p className="font-display text-[28px] leading-none font-bold tracking-[-.03em]">one more hoop<span className="text-russet">.</span></p>
        <p lang="en" className="mt-2 font-display text-[18px] italic">{studio.tagline}</p>
        <p className="mt-3 max-w-[260px] text-[15px] leading-relaxed text-muted">{t('Küçük, bağımsız bir oyun stüdyosu. Sıcak hikâyeler ve elle çizilmiş dünyalar yapıyoruz.', 'A small, independent game studio making warm stories and hand-drawn worlds.')}</p>
      </div>
      <nav aria-label={t('Stüdyo', 'Studio')} className={column}>
        <p className={heading}>{t('Stüdyo', 'Studio')}</p>
        <Link className={textLink} to="/hakkimizda">{t('Hakkımızda', 'About')}</Link>
        <Link className={textLink} to="/kucuk-dunyamiz">{t('Küçük Dünyamız', 'Our Little World')}</Link>
        <Link className={textLink} to="/basin">{t('Basın kiti', 'Press kit')}</Link>
        <Link className={textLink} to="/iletisim">{t('İletişim', 'Contact')}</Link>
      </nav>
      <nav aria-label={t('Oyunlar', 'Games')} className={column}>
        <p className={heading}>{t('Oyunlar', 'Games')}</p>
        <Link lang="en" className={textLink} to={`/oyunlar/${game.slug}`}>{game.title}</Link>
        <Link className={textLink} to="/oyunlar">{t('Tüm projeler', 'All projects')}</Link>
      </nav>
      <div className={column}>
        <p className={heading}>{t('Bize ulaş', 'Get in touch')}</p>
        <a className={`${textLink} break-all`} href={`mailto:${studio.email}`}>{studio.email}</a>
        <a className={`${textLink} text-[#4c5c3f]`} href={studio.discord} target="_blank" rel="noreferrer"><DiscordIcon className="size-4" /> {t('Discord topluluğu', 'Discord community')}</a>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">{socials.filter(s => !s.url).map(s => s.name).join(' · ')}<br />{t('hesapları yakında', 'accounts coming soon')}</p>
        <p className="mt-2 text-[12px] text-muted">{tx(studio.base)}</p>
      </div>
    </div>
    <div className="mx-auto flex min-h-[72px] max-w-[1160px] flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-[#e4d4bd] py-3">
      <p className="flex items-center gap-2 text-[14px] font-semibold"><Bunny name="sleep" decorative className="w-[46px]" /> © {new Date().getFullYear()} one more hoop.</p>
      <button type="button" onClick={() => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })} className={textLink}>{t('Başa dön', 'Back to top')} <span aria-hidden="true">↑</span></button>
    </div>
  </footer>
}

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useLang()
  const [menu, setMenu] = useState(false)
  useSiteMotion(pathname)
  useEffect(() => setMenu(false), [pathname])
  // Only animate page changes, never the very first paint.
  const firstPath = useRef(pathname)
  const animatePage = pathname !== firstPath.current
  useEffect(() => { if (animatePage) firstPath.current = '' }, [animatePage])

  const nav = [
    [t('Oyunlar', 'Games'), '/oyunlar'],
    [t('Hakkımızda', 'About'), '/hakkimizda'],
    [t('Küçük Dünyamız', 'Our Little World'), '/kucuk-dunyamiz'],
  ] as const
  const linkClass = ({ isActive }: { isActive: boolean }) => `${textLink} nav-link w-fit ${isActive ? 'is-active text-russet' : ''}`

  return <>
    <a href="#ana-icerik" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-paper focus:p-3">{t('Ana içeriğe geç', 'Skip to content')}</a>
    <header className="sticky top-0 z-20 border-b border-[#e8dac7] bg-paper/95">
      <div className="mx-auto flex min-h-[72px] max-w-[1320px] items-center justify-between gap-3 px-5 sm:px-10 lg:px-14">
        <Logo />
        <div className="flex items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8">
          <nav id="site-menu" aria-label={t('Ana menü', 'Main menu')} onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); document.querySelector<HTMLButtonElement>('[aria-controls="site-menu"]')?.focus() } }} className={`${menu ? 'flex' : 'hidden'} menu-panel absolute inset-x-0 top-full flex-col gap-1 border-b border-[#e8dac7] bg-paper px-6 py-3 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 lg:gap-8`}>
            {nav.map(([name, to]) => <NavLink key={to} to={to} className={linkClass}>{name}</NavLink>)}
            <a href={studio.discord} target="_blank" rel="noreferrer" className={`${textLink} nav-link w-fit md:hidden`}><DiscordIcon className="size-4 text-[#5b6b4c]" /> Discord</a>
            <NavLink to="/iletisim" className={({ isActive }) => `${textLink} squish w-fit rounded-full border px-5 hover:bg-[#f2e3d0] ${isActive ? 'border-ink bg-[#f2e3d0]' : 'border-[#cdb294]'}`}>{t('İletişim', 'Contact')} <span aria-hidden="true" className="text-russet">↗</span></NavLink>
          </nav>
          <a href={studio.discord} target="_blank" rel="noreferrer" aria-label={t('Discord sunucumuza katıl', 'Join our Discord server')} title="Discord" className="squish hidden h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#a8b395] bg-[#e3e8d6] text-[13px] font-bold text-[#3f4d35] hover:bg-[#d6dec5] lg:flex xl:px-4"><DiscordIcon /><span className="hidden xl:inline">Discord</span></a>
          <LanguageSwitch />
          <button type="button" aria-expanded={menu} aria-controls="site-menu" aria-label={menu ? t('Menüyü kapat', 'Close menu') : t('Menüyü aç', 'Open menu')} onClick={() => setMenu(!menu)} className="squish grid size-11 shrink-0 place-items-center rounded-full border border-[#d9c6af] md:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{menu ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 8.5q8-1.5 16 0M4 15.5q8 1.5 16 0" />}</svg>
          </button>
        </div>
      </div>
    </header>
    <main id="ana-icerik" key={pathname} className={animatePage || !firstPath.current ? 'page-enter' : undefined}>
      <Outlet />
    </main>
    <Footer />
    <HopAcross pageKey={pathname} />
    <ScrollRestoration />
  </>
}
