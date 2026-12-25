import { useState } from 'react'
import { Doodle } from '../motion'
import { categoryNames, sketchCategories, sketches, type SketchCategory, type SketchEntry } from '../content'
import { useLang } from '../i18n'
import { ContactStrip, Meta, PageHeader, SketchCard, SketchDialog } from '../components/ui'

export default function World() {
  const { t, tx } = useLang()
  const [filter, setFilter] = useState<SketchCategory | 'all'>('all')
  const [open, setOpen] = useState<SketchEntry | null>(null)
  const visible = filter === 'all' ? sketches : sketches.filter(entry => entry.category === filter)
  return <>
    <Meta title={t('Küçük Dünyamız', 'Our Little World')} description={t('One More Hoop eskiz defteri: karakter denemeleri, mekân çizimleri ve oyunlarımızın perde arkası.', 'The One More Hoop sketchbook: character studies, location drawings and a peek behind the scenes.')} />
    <PageHeader label={t('Eskiz defteri', 'Sketchbook')} title={t('Küçük Dünyamız', 'Our Little World')} intro={t('Karakter denemeleri, yarım kalmış çizimler ve oyunun perde arkasından küçük notlar. Bir sayfayı açıp yakından bakabilirsin.', 'Character studies, unfinished drawings and little notes from behind the scenes. Open any page for a closer look.')} bunny="curious" bunnyAlt />

    <section aria-label={t('Eskizler', 'Sketches')} className="relative wavy bg-[#e5ead7] px-6 py-12 sm:px-10 lg:py-16">
      <Doodle name="bow" motion="float" depth={-0.05} className="top-10 left-[4%] hidden w-[44px] xl:block" />
      <div className="mx-auto max-w-[1080px]">
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={t('Kategoriye göre süz', 'Filter by category')}>
          {(['all', ...sketchCategories] as const).map(name => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`squish min-h-11 rounded-full border px-5 text-[14px] font-semibold ${filter === name ? 'border-ink bg-ink text-paper' : 'border-[#b9c2a8] bg-[#f3f1e2] hover:bg-[#fcf1df]'}`}>{tx(categoryNames[name])}</button>)}
        </div>
        <p aria-live="polite" className="sr-only">{t(`${visible.length} eskiz gösteriliyor`, `Showing ${visible.length} sketches`)}</p>
        <ul className="mt-10 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((entry, index) => <li key={entry.id} className="motion-safe:animate-[arrive_.45s_ease-out_both]" style={{ animationDelay: `${index * 0.05}s` }}><SketchCard entry={entry} index={index} onOpen={setOpen} /></li>)}
        </ul>
      </div>
    </section>
    <ContactStrip />
    <SketchDialog entry={open} onClose={() => setOpen(null)} />
  </>
}
