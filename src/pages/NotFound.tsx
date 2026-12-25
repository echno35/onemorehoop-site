import { Link } from 'react-router'
import { Bunny } from '../motion'
import { useLang } from '../i18n'
import { Dot, Meta, pill } from '../components/ui'

export default function NotFound() {
  const { t } = useLang()
  return <section className="grid min-h-[70vh] place-items-center px-6 py-16 text-center">
    <Meta title={t('Sayfa bulunamadı', 'Page not found')} description={t('Aradığın sayfa bulunamadı.', 'The page you were looking for could not be found.')} />
    <div>
      <Bunny name="sleep" className="mx-auto w-[180px]" />
      <p className="mt-6 font-note text-[24px] font-semibold text-russet">404</p>
      <h1 className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-none font-bold tracking-[-.06em]">{t('Bu sayfa uyuyakalmış', 'This page fell asleep')}<Dot /></h1>
      <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-muted">{t('Aradığın yer taşınmış ya da hiç var olmamış olabilir. Onu uyandırmayalım; seni ana sayfaya götürelim.', 'What you’re looking for may have moved or never existed. Let’s not wake it up; we’ll take you home instead.')}</p>
      <Link to="/" className={`${pill} mt-7`}>{t('Ana sayfaya dön', 'Back to home')}</Link>
    </div>
  </section>
}
