import { useState } from 'react'
import { Link } from 'react-router'
import { Bunny, Doodle } from '../motion'
import { game, studio } from '../content'
import { useLang } from '../i18n'
import { doodles } from '../bunnies'
import { Restaurant } from '../components/art'
import { ContactStrip, delay, DevlogList, Dot, FoodImage, ghostPill, Meta, SectionLabel } from '../components/ui'

function FeatureIcon({ icon }: { icon: (typeof game.features)[number]['icon'] }) {
  if (icon === 'bowl') return <FoodImage name="ramen" className="p-[10%] [&_img]:drop-shadow-none" />
  const art = doodles[icon]
  return <img src={art.src} width={art.width} height={art.height} alt="" loading="lazy" className="mx-auto h-full w-auto p-[14%]" />
}

const blobs = ['rounded-[46%_54%_50%_50%/55%_48%_52%_45%]', 'rounded-[55%_45%_48%_52%/45%_55%_45%_55%]', 'rounded-[50%_50%_42%_58%/52%_44%_56%_48%]', 'rounded-[44%_56%_55%_45%/50%_52%_48%_50%]']

export default function GameDetail() {
  const { t, tx } = useLang()
  const [shot, setShot] = useState(0)
  const shots = [
    { label: t('Gündüz', 'Day'), caption: t('Restoranın dışı — gündüz: yeşillikler arasında küçük bir mola.', 'Outside the restaurant by day: a little break among the greenery.'), night: false },
    { label: t('Akşam', 'Evening'), caption: t('Akşam servisi: hava kararınca fenerler yanıyor.', 'Evening service: the lanterns come on as night falls.'), night: true },
  ]
  return <>
    <Meta title={game.title} description={`${game.title}: ${tx(game.short)}`} />

    <section aria-labelledby="game-title" className="relative px-6 pt-10 pb-14 sm:px-10 md:pt-14">
      <div className="mx-auto max-w-[1160px]">
        <nav aria-label={t('Sayfa yolu', 'Breadcrumb')} className="mb-6 text-[13px] font-semibold text-muted"><Link className="hover:text-russet" to="/oyunlar">{t('Oyunlar', 'Games')}</Link> <span aria-hidden="true">/</span> <span aria-current="page" lang="en">{game.title}</span></nav>
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div className="motion-safe:animate-[arrive_.6s_ease-out_both]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#a8b395] bg-[#e0e6d2] px-3 py-1 text-[12px] font-bold tracking-[.08em] text-[#425137] uppercase"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#62784d] motion-safe:animate-pulse" /> {tx(game.status)}</span>
            <h1 id="game-title" lang="en" className="mt-4 font-display text-[clamp(3rem,7.5vw,6rem)] leading-[.9] font-[750] tracking-[-.065em]">{game.title}<Dot /></h1>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.7] text-muted">{tx(game.short)}</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end motion-safe:animate-[arrive_.8s_ease-out_both]">
            <span className="inline-flex min-h-12 cursor-default items-center gap-3 rounded-full bg-[#e9dcc8] px-6 py-3 text-[14px] font-semibold text-muted">{t('Steam sayfası yakında', 'Steam page coming soon')}</span>
            <a className={ghostPill} href={`mailto:${studio.email}?subject=${encodeURIComponent(`${game.title} — ${t('haber ver', 'let me know')}`)}`}>{t('Çıkınca bana haber ver', 'Tell me when it’s out')} <span aria-hidden="true">✉</span></a>
          </div>
        </div>
      </div>
    </section>

    <section aria-label={t('Görseller', 'Images')} className="px-6 sm:px-10">
      <div className="mx-auto max-w-[1160px]">
        <figure className="relative">
          <Bunny name="peek" decorative delay={3.1} className="absolute -top-[57px] right-8 z-[1] w-[84px] md:-top-[74px] md:right-14 md:w-[110px]" />
          <div className="aspect-[1.4] overflow-hidden rounded-[24px] border border-[#896d53]/55 shadow-[0_6px_0_#e3d2ba] sm:aspect-[1.85]"><Restaurant night={shots[shot].night} /></div>
          <figcaption aria-live="polite" className="mt-3 text-sm text-muted"><strong className="text-ink">{t('Konsept çizimi', 'Concept art')}</strong> — {shots[shot].caption}</figcaption>
        </figure>
        <div className="mt-4 flex flex-wrap items-center gap-3" role="group" aria-label={t('Görsel seç', 'Choose image')}>
          {shots.map((item, i) => <button key={i} type="button" aria-pressed={shot === i} onClick={() => setShot(i)} className={`squish h-16 w-26 overflow-hidden rounded-xl border-2 ${shot === i ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'}`}><span className="sr-only">{item.label}</span><span aria-hidden="true" className="block h-full"><Restaurant night={item.night} /></span></button>)}
          {[t('Mutfak', 'Kitchen'), t('Menü', 'Menu')].map(label => <span key={label} className="grid h-16 w-26 place-items-center rounded-xl border-2 border-dashed border-[#cdb89c] text-center text-[11px] leading-tight font-semibold text-muted">{label}<br />{t('yakında', 'soon')}</span>)}
        </div>
      </div>
    </section>

    <section aria-labelledby="story-title" className="relative px-6 py-16 sm:px-10 lg:py-22">
      <Doodle name="leaf" depth={-0.05} className="top-16 right-[5%] hidden w-[36px] lg:block" />
      <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div data-reveal>
          <SectionLabel align="start">{t('Hikâye', 'Story')}</SectionLabel>
          <h2 id="story-title" className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.4rem)] leading-[.98] font-bold tracking-[-.055em]">{t('Köşedeki küçük dükkân', 'The little shop on the corner')}<Dot /></h2>
          {game.long.map((text, i) => <p key={i} className="mt-4 max-w-[620px] text-[17px] leading-[1.8] text-muted first-of-type:mt-5">{tx(text)}</p>)}
        </div>
        <aside data-reveal style={delay(0.12)} aria-label={t('Oyun bilgileri', 'Game facts')} className="self-start rounded-[22px] bg-[#efe2cd] p-6">
          <dl>
            {game.facts.map(([term, value], i) => <div key={i} className="flex justify-between gap-4 border-b border-dashed border-[#cdb89c] py-3 last:border-0">
              <dt className="text-[13px] font-bold tracking-[.08em] text-russet uppercase">{tx(term)}</dt>
              <dd className="text-right text-[14px] font-semibold">{tx(value)}</dd>
            </div>)}
          </dl>
        </aside>
      </div>
    </section>

    <section aria-labelledby="features-title" className="wavy bg-[#e5ead7] px-6 py-16 sm:px-10 lg:py-20">
      <div className="mx-auto max-w-[1160px]">
        <div data-reveal className="text-center">
          <SectionLabel>{t('Neler yapacaksın?', 'What will you do?')}</SectionLabel>
          <h2 id="features-title" className="mt-2 font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none font-bold tracking-[-.06em]">{t('Bir günün tarifi', 'A recipe for a day')}<Dot /></h2>
        </div>
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {game.features.map((feature, i) => <li key={i} data-reveal style={delay(0.08 + i * 0.08)} className="text-center sm:text-left">
            <span aria-hidden="true" className={`mx-auto mb-4 grid size-24 place-items-center overflow-hidden bg-[#fcf1df] sm:mx-0 ${blobs[i]}`}><FeatureIcon icon={feature.icon} /></span>
            <p className="font-note text-[20px] font-semibold text-russet">0{i + 1}</p>
            <h3 className="font-display text-[23px] leading-tight font-semibold tracking-tight">{tx(feature.title)}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-muted">{tx(feature.text)}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section aria-labelledby="game-devlog-title" className="px-6 pt-16 sm:px-10 lg:pt-20">
      <div className="mx-auto grid max-w-[1080px] gap-8 md:grid-cols-[.7fr_1fr] md:gap-16">
        <div data-reveal className="text-center md:text-left">
          <SectionLabel align="start">{t('Geliştirme günlüğü', 'Devlog')}</SectionLabel>
          <h2 id="game-devlog-title" className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.2rem)] leading-[.95] font-bold tracking-[-.06em]">{t('Mutfaktan son haberler', 'Latest from the kitchen')}<Dot /></h2>
        </div>
        <DevlogList />
      </div>
    </section>

    <section aria-labelledby="faq-title" className="px-6 pt-16 sm:px-10 lg:pt-20">
      <div className="mx-auto grid max-w-[1080px] gap-8 md:grid-cols-[.7fr_1fr] md:gap-16">
        <div data-reveal className="text-center md:text-left">
          <SectionLabel align="start">{t('Sıkça sorulanlar', 'FAQ')}</SectionLabel>
          <h2 id="faq-title" className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.2rem)] leading-[.95] font-bold tracking-[-.06em]">{t('Merak edenlere', 'For the curious')}<Dot /></h2>
          <Bunny name="curious" decorative delay={2.2} className="mx-auto mt-6 hidden w-[96px] md:mx-0 md:block" />
        </div>
        <div className="border-t border-dashed border-[#cdb89c]">
          {game.faqs.map(([question, answer], i) => <details key={i} data-reveal style={delay(i * 0.06)} className="faq group border-b border-dashed border-[#cdb89c]">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[20px] leading-tight font-semibold tracking-tight [&::-webkit-details-marker]:hidden">{tx(question)}<span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-[#c9ae92] text-russet motion-safe:transition-transform group-open:rotate-45">+</span></summary>
            <p className="pb-5 text-[16px] leading-relaxed text-muted">{tx(answer)}</p>
          </details>)}
        </div>
      </div>
    </section>

    <ContactStrip />
  </>
}
