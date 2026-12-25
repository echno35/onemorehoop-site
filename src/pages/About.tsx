import { Bunny, Doodle } from '../motion'
import { principles, studio, team } from '../content'
import { useLang } from '../i18n'
import { ContactStrip, delay, Dot, Meta, PageHeader, SectionLabel } from '../components/ui'

export default function About() {
  const { t, tx } = useLang()
  return <>
    <Meta title={t('Hakkımızda', 'About')} description={t('One More Hoop, sıcak ve elle çizilmiş oyunlar yapan küçük, bağımsız bir oyun geliştirme ekibi.', 'One More Hoop is a small, independent team making warm, hand-drawn games.')} />
    <PageHeader label={t('Stüdyodan', 'From the studio')} title={t('Küçük bir ekibiz', 'We’re a tiny team')} intro={t('Bir masada, birkaç defter, bolca çay ve çok fazla tavşan çizimiyle başladık. Hâlâ aynı masadayız.', 'We started at one table with a few notebooks, plenty of tea and far too many rabbit drawings. We’re still at that same table.')} bunny="read" />

    <section aria-labelledby="story-title" className="relative wavy bg-[#f2e7d5]/70 px-6 py-16 sm:px-10 lg:py-22">
      <Doodle name="heart" motion="float" depth={0.07} className="top-12 right-[7%] hidden w-[26px] md:block" />
      <div className="mx-auto grid max-w-[1080px] gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
        <div data-reveal>
          <SectionLabel align="start">{t('Hikâyemiz', 'Our story')}</SectionLabel>
          <h2 id="story-title" className="mt-3 font-display text-[clamp(2.3rem,4.8vw,3.6rem)] leading-[.96] font-bold tracking-[-.055em]">{t('Bir tur daha, bir çember daha', 'One more round, one more hoop')}<Dot /></h2>
        </div>
        <div data-reveal style={delay(0.1)} className="space-y-4 text-[17px] leading-[1.8] text-muted">
          <p>{t('“One more hoop” bizim için oyun oynarken söylenen o tanıdık cümle: “Bir tur daha, sonra kalkıyorum.” İnsanın tekrar dönmek istediği yerleri seviyoruz; yapmaya çalıştığımız da tam olarak bu.', '“One more hoop” is that familiar thing you say while playing: “Just one more round, then I’ll stop.” We love places you want to return to, and that’s exactly what we try to make.')}</p>
          <p>{t('Büyük bir stüdyo değiliz ve olmak gibi bir derdimiz de yok. Her kararı birlikte veriyor, her çizimi elden geçiriyor, oyunlarımızı önce kendimiz için eğlenceli hâle getiriyoruz.', 'We’re not a big studio, and we don’t want to be. We make every decision together, go over every drawing by hand and make our games fun for ourselves first.')}</p>
          <p>{t(`Merkezimiz ${tx(studio.base)}. Ama aklımızın yarısı hep küçük bir Japon restoranının mutfağında.`, `We’re based in ${tx(studio.base)}, but half our minds are always in the kitchen of a little Japanese restaurant.`)}</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="principles-title" className="px-6 py-16 sm:px-10 lg:py-22">
      <div className="mx-auto max-w-[1080px]">
        <div data-reveal className="text-center">
          <SectionLabel>{t('Nasıl çalışıyoruz', 'How we work')}</SectionLabel>
          <h2 id="principles-title" className="mt-2 font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none font-bold tracking-[-.06em]">{t('Üç küçük söz', 'Three small promises')}<Dot /></h2>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {principles.map(([title, text], i) => <li key={i} data-reveal style={delay(0.08 + i * 0.1)} className="relative pt-14">
            <span aria-hidden="true" className="absolute top-0 left-0 font-display text-[64px] leading-none font-bold text-[#e5cdb4]">{i + 1}</span>
            <h3 className="relative font-display text-[25px] leading-tight font-semibold tracking-tight">{tx(title)}</h3>
            <p className="relative mt-2 text-[16px] leading-relaxed text-muted">{tx(text)}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section aria-labelledby="team-title" className="relative wavy bg-[#e5ead7] px-6 py-16 sm:px-10 lg:py-20">
      <Doodle name="star" motion="twinkle" depth={0.06} className="top-10 right-[8%] w-[22px]" />
      <div className="mx-auto max-w-[1080px]">
        <div data-reveal className="text-center">
          <SectionLabel>{t('Ekip', 'Team')}</SectionLabel>
          <h2 id="team-title" className="mt-2 font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none font-bold tracking-[-.06em]">{t('Masanın etrafındakiler', 'Around the table')}<Dot /></h2>
        </div>
        <ul className="mx-auto mt-12 grid max-w-[720px] gap-10 sm:grid-cols-2">
          {team.map((member, i) => <li key={member.name} data-reveal style={delay(0.08 + i * 0.1)} className="text-center">
            <span className="mx-auto grid size-36 place-items-center rounded-full border-2 border-dashed border-[#a9b99b] bg-[#f3efdf]"><Bunny name={member.bunny} decorative delay={1 + i * 1.3} className="w-[64%]" /></span>
            <h3 className="mt-4 font-display text-[24px] font-semibold tracking-tight">{member.name}</h3>
            <p className="text-[13px] font-bold tracking-[.1em] text-russet uppercase">{tx(member.role)}</p>
            <p className="mx-auto mt-2 max-w-[260px] text-[16px] leading-relaxed text-muted">{tx(member.note)}</p>
          </li>)}
        </ul>
      </div>
    </section>
    <ContactStrip />
  </>
}
