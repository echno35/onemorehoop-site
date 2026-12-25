import { bunnies, doodles, foods } from '../bunnies'
import { game, studio } from '../content'
import { useLang } from '../i18n'
import { delay, Dot, ghostPill, Meta, PageHeader, SectionLabel } from '../components/ui'

export default function Press() {
  const { t, tx } = useLang()
  const facts: [string, string][] = [[t('Stüdyo', 'Studio'), 'One More Hoop'], [t('Kuruluş', 'Founded'), studio.founded], [t('Merkez', 'Based in'), tx(studio.base)], [t('Ekip', 'Team'), tx(studio.size)], [t('İletişim', 'Contact'), studio.pressEmail]]
  const assets = [
    [t('Tavşan · çörek', 'Rabbit · bun'), bunnies.heart.src],
    [t('Tavşan · el sallayan', 'Rabbit · waving'), bunnies.cheer.src],
    [t('Tavşan · kitap', 'Rabbit · book'), bunnies.read.src],
    [t('Tavşan · çiçek', 'Rabbit · flower'), bunnies.flower.src],
    [t('Ramen kâsesi', 'Bowl of ramen'), foods.ramen.download],
    [t('Havuç', 'Carrot'), doodles.carrot.src],
  ] as const
  return <>
    <Meta title={t('Basın kiti', 'Press kit')} description={t('One More Hoop basın kiti: stüdyo bilgileri, Cozy Japanese Restaurant açıklamaları ve indirilebilir görseller.', 'One More Hoop press kit: studio facts, Cozy Japanese Restaurant descriptions and downloadable artwork.')} />
    <PageHeader label={t('Basın kiti', 'Press kit')} title={t('Basın için', 'For the press')} intro={t('Stüdyomuz ve oyunumuz hakkında yazmak istersen ihtiyacın olan bilgiler ve görseller burada. Eksik bir şey olursa bize yaz.', 'Writing about our studio or game? Everything you need is here. If something’s missing, just ask.')} bunny="sit" bunnyAlt>
      <a className={`${ghostPill} mt-6`} href={`mailto:${studio.pressEmail}`}>{studio.pressEmail}</a>
    </PageHeader>

    <section aria-labelledby="facts-title" className="wavy bg-[#f2e7d5]/70 px-6 py-16 sm:px-10 lg:py-20">
      <div className="mx-auto grid max-w-[1080px] gap-10 md:grid-cols-[320px_1fr] md:gap-16">
        <div data-reveal>
          <SectionLabel align="start">{t('Bilgi kartı', 'Fact sheet')}</SectionLabel>
          <h2 id="facts-title" className="mt-3 font-display text-[36px] leading-none font-bold tracking-[-.05em]">{t('Kısaca', 'At a glance')}<Dot /></h2>
          <dl className="mt-6">
            {facts.map(([term, value]) => <div key={term} className="flex justify-between gap-4 border-b border-dashed border-[#cdb89c] py-3"><dt className="text-[13px] font-bold tracking-[.08em] text-russet uppercase">{term}</dt><dd className="text-right text-[14px] font-semibold break-all">{value}</dd></div>)}
          </dl>
        </div>
        <div data-reveal style={delay(0.1)} className="space-y-8">
          <div>
            <h3 className="text-[12px] font-bold tracking-[.16em] text-russet uppercase">{t('Stüdyo — kısa açıklama', 'Studio — short description')}</h3>
            <p className="mt-2 text-[16px] leading-[1.8]">{t('One More Hoop, sıcak hikâyeler ve elle çizilmiş küçük dünyalar yapan bağımsız bir oyun stüdyosudur.', 'One More Hoop is an independent game studio making warm stories and small, hand-drawn worlds.')}</p>
          </div>
          <div>
            <h3 className="text-[12px] font-bold tracking-[.16em] text-russet uppercase"><span lang="en">{game.title}</span> — {t('kısa açıklama', 'short description')}</h3>
            <p className="mt-2 text-[16px] leading-[1.8]">{tx(game.short)}</p>
          </div>
          <div>
            <h3 className="text-[12px] font-bold tracking-[.16em] text-russet uppercase">{t('Uzun açıklama', 'Long description')}</h3>
            {game.long.map((text, i) => <p key={i} className="mt-2 text-[17px] leading-[1.8] text-muted">{tx(text)}</p>)}
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="assets-title" className="px-6 py-16 sm:px-10 lg:py-20">
      <div className="mx-auto max-w-[1080px]">
        <div data-reveal className="text-center">
          <SectionLabel>{t('Görseller', 'Artwork')}</SectionLabel>
          <h2 id="assets-title" className="mt-2 font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none font-bold tracking-[-.06em]">{t('İndirilebilir dosyalar', 'Downloads')}<Dot /></h2>
          <p className="mx-auto mt-4 max-w-lg text-[16px] leading-relaxed text-muted">{t("Şeffaf arka planlı PNG dosyaları. Lütfen çizimleri değiştirmeden ve One More Hoop'u belirterek kullan.", 'Transparent PNG files. Please use the drawings unaltered and credit One More Hoop.')}</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {assets.map(([label, src], i) => <li key={src} data-reveal style={delay(i * 0.05)}>
            <a href={src} download className="press group flex h-full flex-col items-center rounded-[18px] border border-[#e0cdb4] bg-[#fbf3e6] p-4 text-center transition-colors hover:border-[#c9ae92] hover:bg-[#f8ecd9]">
              <img src={src} alt="" loading="lazy" className="h-24 w-auto object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-rotate-3" />
              <span className="mt-3 text-[13px] font-semibold">{label}</span>
              <span className="mt-1 text-[12px] font-bold text-russet">{t('PNG indir ↓', 'Download PNG ↓')}</span>
            </a>
          </li>)}
        </ul>
      </div>
    </section>
  </>
}
