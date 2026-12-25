import { useState } from 'react'
import { Link } from 'react-router'
import { Bunny, Doodle } from '../motion'
import { game, sketches, studio, type SketchEntry } from '../content'
import { useLang } from '../i18n'
import { Arrow, CornerEars, MeadowRabbit, Restaurant } from '../components/art'
import { ContactStrip, delay, DevlogList, DiscordIcon, discordPill, Dot, ghostPill, Meta, pill, SectionLabel, SketchCard, SketchDialog, textLink } from '../components/ui'

export function GameFeature({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const { t, tx } = useLang()
  const Heading = headingLevel
  return <div data-reveal style={delay(0.12)}>
    <article className="group relative grid rounded-[26px] border border-[#ecdfcb] bg-[#fbf1e1] p-2.5 shadow-[0_22px_44px_-28px_rgb(73_51_41/0.45)] motion-safe:transition-[translate,box-shadow] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] hover:shadow-[0_34px_60px_-30px_rgb(73_51_41/0.5)] motion-safe:hover:-translate-y-2 md:grid-cols-[1.26fr_1fr]">
      <Bunny name="peek" decorative delay={3.1} className="absolute -top-[57px] right-8 z-[1] w-[84px] md:-top-[74px] md:right-12 md:w-[110px]" />
      <Link to={`/oyunlar/${game.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[1.55] overflow-hidden rounded-[17px] border border-[#896d53]/40 md:aspect-auto md:min-h-[355px]">
        <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-[1.03]"><Restaurant /></div>
        <CornerEars />
        <span className="absolute bottom-3 left-3 rounded-full bg-paper px-3 py-1 text-[12px] font-bold text-ink uppercase">{t('Konsept çizimi', 'Concept art')}</span>
      </Link>
      <div className="flex flex-col items-start justify-center px-4 py-7 sm:px-7 md:px-9 lg:px-11">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#a8b395] bg-[#e0e6d2] px-3 py-1 text-[12px] font-bold tracking-[.08em] text-[#425137] uppercase"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#62784d] motion-safe:animate-pulse" /> {tx(game.status)}</span>
        <Heading lang="en" className="mt-4 font-display text-[clamp(2rem,4.5vw,3.7rem)] leading-[.98] font-[700] tracking-[-.055em]">{game.title}</Heading>
        <p className="mt-4 max-w-[390px] text-[16px] leading-relaxed text-muted">{tx(game.short)}</p>
        <Link to={`/oyunlar/${game.slug}`} className={`${pill} mt-6`}>{t('Oyunu incele', 'Explore the game')} <Arrow /></Link>
      </div>
    </article>
  </div>
}

export default function Home() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState<SketchEntry | null>(null)
  return <>
    <Meta description={t('One More Hoop, küçük dünyalar ve sıcak hikâyeler yapan bağımsız bir oyun stüdyosu. İlk oyunumuz Cozy Japanese Restaurant geliştiriliyor.', 'One More Hoop is an independent game studio making small worlds and warm stories. Our first game, Cozy Japanese Restaurant, is in development.')} />

    <section aria-labelledby="hero-title" className="relative isolate">
      <Doodle name="star" motion="twinkle" depth={0.08} className="top-[12%] left-[3.5%] hidden w-[26px] xl:block" />
      <Doodle name="leaf" depth={-0.06} delay={-2} className="top-[16%] right-[2.5%] hidden w-[38px] xl:block" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-0 px-6 pt-13 pb-10 sm:px-10 md:grid-cols-[.95fr_1.05fr] md:gap-6 md:pt-11 lg:px-10 lg:pt-9">
        <div className="motion-safe:animate-[arrive_.65s_ease-out_both]">
          <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#e1c9b1] bg-[#f8e9d6] px-3.5 py-1.5 text-[12px] font-bold tracking-[.14em] text-russet uppercase"><span aria-hidden="true" className="text-[15px] leading-none">✦</span> {t('Bağımsız oyun stüdyosu', 'Independent game studio')}</p>
          <h1 id="hero-title" className="font-display text-[clamp(3.9rem,8.6vw,7.85rem)] leading-[.9] font-[750] tracking-[-.06em] [word-spacing:.1em]">one more<br />hoop<Dot /></h1>
          <p lang="en" className="mt-6 font-display text-[clamp(1.35rem,3vw,2.1rem)] leading-tight font-medium italic tracking-[-.02em]">{studio.tagline}</p>
          {lang === 'tr' && <p className="mt-1 -rotate-1 font-note text-[22px] leading-none font-semibold text-russet"><span aria-hidden="true">↳ </span>{studio.taglineTr}</p>}
          <p className="mt-3 max-w-[360px] text-[16px] leading-[1.7] text-muted">{t('Küçük dünyalar kuruyoruz. İçini sıcak hikâyeler, çizimler ve biraz tavşan neşesiyle dolduruyoruz.', 'We build small worlds and fill them with warm stories, drawings and a little rabbit joy.')}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className={pill} to={`/oyunlar/${game.slug}`}>{t('İlk oyunumuzu keşfet', 'Discover our first game')} <Arrow /></Link>
            <a className={discordPill} href={studio.discord} target="_blank" rel="noreferrer"><DiscordIcon /> {t('Discord’a katıl', 'Join our Discord')}</a>
          </div>
        </div>
        <figure className="relative mx-auto mt-3 w-full max-w-[570px] md:mt-0 motion-safe:animate-[arrive_.85s_ease-out_both]">
          <MeadowRabbit />
          <Bunny name="heart" eager delay={0.6} className="absolute bottom-[19%] left-1/2 w-[33%] -translate-x-1/2" />
          <figcaption className="absolute right-[5%] bottom-[2%] -rotate-6 font-note text-[17px] font-semibold text-russet sm:text-[20px]"><span aria-hidden="true">↳ </span>{t('fırından yeni çıktı!', 'fresh from the oven!')}</figcaption>
        </figure>
      </div>
    </section>

    <section aria-labelledby="games-title" className="relative wavy bg-[#f2e7d5]/70 px-6 pt-12 pb-16 sm:px-10 lg:pt-13 lg:pb-20">
      <Doodle name="carrot" pop motion="float" depth={0.07} className="top-14 left-[8%] hidden w-[30px] md:block" />
      <Doodle name="flower" depth={-0.05} delay={-3} className="top-20 right-[8%] hidden w-[30px] md:block" />
      <div className="mx-auto max-w-[1160px]">
        <div data-reveal className="mb-8 text-center md:mb-12">
          <SectionLabel>{t('01 / Oyun atölyesi', '01 / Game workshop')}</SectionLabel>
          <h2 id="games-title" className="mt-2 font-display text-[clamp(2.7rem,6vw,4.4rem)] leading-none font-[700] tracking-[-.065em]">{t('Oyunlarımız', 'Our games')}<Dot /></h2>
        </div>
        <GameFeature />
      </div>
    </section>

    <section aria-labelledby="about-title" className="relative px-6 py-17 sm:px-10 lg:py-24">
      <Doodle name="heart" motion="float" depth={0.08} className="top-14 right-[6%] hidden w-[26px] md:block" />
      <Doodle name="flower" depth={-0.05} delay={-1.5} className="bottom-12 left-[5%] hidden w-[32px] md:block" />
      <div className="mx-auto grid max-w-[1030px] items-center gap-8 md:grid-cols-[.8fr_1fr] md:gap-16">
        <div data-reveal className="relative mx-auto w-full max-w-[365px] -rotate-3 rounded-[49%_51%_47%_53%/55%_44%_56%_45%] bg-[#ecd1c2] px-9 py-9 text-center">
          <Bunny name="read" delay={1.7} className="mx-auto w-[58%]" /><p className="mt-2 font-note text-[23px] font-semibold text-russet">{t('merhaba, bizden sana!', 'hello from us to you!')}</p>
        </div>
        <div data-reveal style={delay(0.12)} className="text-center md:text-left">
          <SectionLabel align="start">{t('02 / Stüdyodan', '02 / From the studio')}</SectionLabel>
          <h2 id="about-title" className="mt-3 font-display text-[clamp(2.6rem,5.5vw,4.15rem)] leading-[.95] font-bold tracking-[-.06em]">{t('Küçük bir ekibiz', 'We’re a tiny team')}<Dot /></h2>
          <p className="mt-5 text-[17px] leading-[1.75] text-muted">{t('Biz One More Hoop, kendi oyunlarını yapan küçük, bağımsız bir ekibiz. Çizim yapmayı, oyunlarla hikâye anlatmayı ve bir pencereye saksı koymak gibi küçük ayrıntılarla uğraşmayı seviyoruz.', 'We are One More Hoop, a small independent team making our own games. We love drawing, telling stories through play and fussing over little details, like putting a plant on a windowsill.')}</p>
          <p className="mt-3 text-[17px] leading-[1.75] text-muted">{t('Oyunlarımız, acele etmeden vakit geçirebileceğin ve canın istediğinde dönebileceğin küçük yerler olsun istiyoruz.', 'We want our games to be little places where you can spend time without hurrying, and come back to whenever you like.')}</p>
          <Link to="/hakkimizda" className={`${textLink} squish mt-4 text-russet`}><span className="underline decoration-[#b67e6a] underline-offset-5">{t('Ekibi tanı', 'Meet the team')}</span><Arrow /></Link>
        </div>
      </div>
    </section>

    <section aria-labelledby="world-title" className="relative wavy bg-[#e5ead7] px-6 py-14 sm:px-10 lg:py-19">
      <Doodle name="star" motion="twinkle" depth={0.06} delay={1.2} className="top-7 right-6 w-[20px] md:top-12 md:right-[8%] md:w-[26px]" />
      <Doodle name="bow" motion="float" depth={-0.06} className="top-16 left-[6%] hidden w-[46px] md:block" />
      <div className="mx-auto max-w-[1080px] text-center">
        <div data-reveal>
          <SectionLabel>{t('03 / Eskiz defteri', '03 / Sketchbook')}</SectionLabel>
          <h2 id="world-title" className="mt-2 font-display text-[clamp(2.7rem,6vw,4.4rem)] leading-none font-bold tracking-[-.06em]">{t('Küçük Dünyamız', 'Our Little World')}<Dot /></h2>
          <p className="mx-auto mt-4 max-w-lg text-[16px] leading-relaxed text-muted">{t('Karakter denemeleri, yarım kalmış çizimler ve oyunun perde arkasından küçük notlar.', 'Character studies, unfinished drawings and little notes from behind the scenes.')}</p>
        </div>
        <div className="mt-9 grid gap-6 sm:grid-cols-3">
          {sketches.slice(0, 3).map((entry, index) => <div key={entry.id} data-reveal style={delay(0.08 + index * 0.1)}><SketchCard entry={entry} index={index} onOpen={setOpen} /></div>)}
        </div>
        <Link to="/kucuk-dunyamiz" className={`${ghostPill} mt-10 bg-[#f3f1e2]`}>{t('Defterin tamamına göz at', 'Browse the whole sketchbook')} <Arrow /></Link>
      </div>
    </section>

    <section aria-labelledby="devlog-title" className="px-6 pt-16 sm:px-10 lg:pt-22">
      <div className="mx-auto grid max-w-[1080px] gap-8 md:grid-cols-[.7fr_1fr] md:gap-16">
        <div data-reveal className="text-center md:text-left">
          <SectionLabel align="start">{t('04 / Geliştirme günlüğü', '04 / Devlog')}</SectionLabel>
          <h2 id="devlog-title" className="mt-3 font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-[.95] font-bold tracking-[-.06em]">{t('Atölyeden notlar', 'Notes from the workshop')}<Dot /></h2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">{t('Oyunu yaparken başımıza gelenleri, küçük zaferleri ve eğri çizgileri buraya not ediyoruz.', 'What happens while we make the game: small wins, wobbly lines and everything in between.')}</p>
          <Bunny name="side" decorative className="mx-auto mt-6 hidden w-[90px] md:mx-0 md:block" />
        </div>
        <DevlogList limit={3} />
      </div>
    </section>

    <ContactStrip />
    <SketchDialog entry={open} onClose={() => setOpen(null)} />
  </>
}
