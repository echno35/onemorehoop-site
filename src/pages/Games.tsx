import { Bunny, Doodle } from '../motion'
import { useLang } from '../i18n'
import { ContactStrip, delay, Dot, Meta, PageHeader } from '../components/ui'
import { GameFeature } from './Home'

export default function Games() {
  const { t } = useLang()
  return <>
    <Meta title={t('Oyunlar', 'Games')} description={t('One More Hoop oyunları: ilk projemiz Cozy Japanese Restaurant ve defterimizde bekleyen küçük dünyalar.', 'Games by One More Hoop: our first project Cozy Japanese Restaurant, and the small worlds waiting in our sketchbook.')} />
    <PageHeader label={t('Oyun atölyesi', 'Game workshop')} title={t('Oyunlar', 'Games')} intro={t('Her oyunumuz küçük ama içi dolu bir yer. Şu an tek bir dünyaya bütün sevgimizi veriyoruz; sıradakiler defterde sırasını bekliyor.', 'Each of our games is a small place with a lot inside. Right now all our love goes into one world; the next ones are waiting their turn in the sketchbook.')} bunny="flower" />

    <section aria-label={t('Projeler', 'Projects')} className="relative wavy bg-[#f2e7d5]/70 px-6 pt-22 pb-16 sm:px-10 md:pt-26 lg:pb-20">
      <Doodle name="carrot" pop motion="float" depth={0.07} className="top-10 left-[7%] hidden w-[30px] md:block" />
      <div className="mx-auto max-w-[1160px]">
        <GameFeature headingLevel="h2" />

        <div data-reveal style={delay(0.1)} className="mt-14 grid items-center gap-6 rounded-[26px] border-2 border-dashed border-[#d3bc9f] px-6 py-10 text-center sm:grid-cols-[auto_1fr] sm:px-10 sm:text-left">
          <Bunny name="back" decorative className="mx-auto w-[86px]" />
          <div>
            <p className="text-[12px] font-bold tracking-[.16em] text-russet uppercase">{t('Proje 02', 'Project 02')}</p>
            <h2 className="mt-1 font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-tight font-bold tracking-[-.05em]">{t('Bir sonraki küçük dünya', 'The next small world')}<Dot mark="…" /></h2>
            <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-muted">{t('Henüz sadece birkaç eskiz ve bir sürü fikir. Tavşanımız arkasını dönmüş, ne çizdiğimizi göstermek istemiyor. Zamanı gelince ilk burada paylaşacağız.', 'Just a few sketches and plenty of ideas so far. Our rabbit has turned its back and won’t show you what we’re drawing. When the time comes, you’ll see it here first.')}</p>
          </div>
        </div>
      </div>
    </section>
    <ContactStrip />
  </>
}
