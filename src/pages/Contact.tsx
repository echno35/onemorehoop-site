import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Bunny, Doodle, Paw } from '../motion'
import { socials, studio } from '../content'
import { useLang } from '../i18n'
import { delay, Dot, Meta, pill, SectionLabel } from '../components/ui'

const field = 'mt-1.5 block w-full rounded-2xl border border-[#d6bfa6] bg-[#fdf6ea] px-4 py-3 text-[15px] text-ink placeholder:text-[#9a8577] transition-colors focus:border-ink focus:outline-none'

export default function Contact() {
  const { t } = useLang()
  const [sent, setSent] = useState(false)
  const topics = [t('Merhaba demek istiyorum', 'Just saying hello'), t('Oyun hakkında', 'About the game'), t('Basın', 'Press'), t('İş birliği', 'Collaboration')]

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `[${data.get('topic')}] ${data.get('name')}`
    const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`
    window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return <>
    <Meta title={t('İletişim', 'Contact')} description={t('One More Hoop ile iletişime geç: e-posta, sosyal medya ve basın soruları.', 'Get in touch with One More Hoop: email, social media and press enquiries.')} />
    <section aria-labelledby="contact-title" className="relative px-6 pt-12 pb-16 sm:px-10 md:pt-16 lg:pb-22">
      <Doodle name="carrot" pop motion="float" depth={0.06} revealDelay={0.4} className="top-14 right-[6%] hidden w-[30px] lg:block" />
      <div className="mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div className="motion-safe:animate-[arrive_.6s_ease-out_both]">
          <SectionLabel align="start">{t('İletişim', 'Contact')}</SectionLabel>
          <h1 id="contact-title" className="mt-3 text-center font-display text-[clamp(3rem,7.5vw,5.6rem)] leading-[.9] font-[750] tracking-[-.055em] md:text-left">{t('Bir merhaba', 'Say hello')}<Dot mark="?" /></h1>
          <p className="mt-5 max-w-[440px] text-center text-[17px] leading-[1.75] text-muted md:text-left">{t('Oyunlarımız hakkında konuşmak, iş birliği önermek ya da sadece selam vermek istersen seni duymak isteriz. Genelde birkaç gün içinde dönüyoruz.', 'Want to talk about our games, pitch a collaboration or just say hi? We’d love to hear from you, and we usually reply within a few days.')}</p>

          <dl className="mt-9 space-y-5">
            <div>
              <dt className="text-[12px] font-bold tracking-[.16em] text-russet uppercase">{t('E-posta', 'Email')}</dt>
              <dd><a className="font-display text-[clamp(1.3rem,3vw,1.75rem)] font-semibold tracking-tight break-all underline decoration-[#d5b49e] underline-offset-6 hover:text-russet" href={`mailto:${studio.email}`}>{studio.email}</a></dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold tracking-[.16em] text-russet uppercase">{t('Basın', 'Press')}</dt>
              <dd className="text-[15px] text-muted"><a className="font-semibold text-ink underline underline-offset-4 hover:text-russet" href={`mailto:${studio.pressEmail}`}>{studio.pressEmail}</a> · <Link className="font-semibold text-ink underline underline-offset-4 hover:text-russet" to="/basin">{t('Basın kiti', 'Press kit')}</Link></dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold tracking-[.16em] text-russet uppercase">{t('Sosyal medya', 'Social media')}</dt>
              <dd>
                <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
                  {socials.map(social => <li key={social.name} className="flex min-h-10 items-center gap-2 text-[14px]">
                    {social.url ? <a className="font-semibold underline underline-offset-4 hover:text-russet" href={social.url} target="_blank" rel="noreferrer">{social.name}</a> : <><span className="font-semibold">{social.name}</span><span className="rounded-full bg-[#ece0cc] px-2 py-0.5 text-[10px] font-bold tracking-wide text-muted uppercase">{t('yakında', 'soon')}</span></>}
                  </li>)}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div data-reveal style={delay(0.1)} className="relative rounded-[30px] border border-[#dec0ae] bg-[#efd9cb] p-6 sm:p-9">
          <Bunny name="cheer" delay={4.3} className="absolute -top-[70px] right-8 w-[76px]" />
          {[[22, 0, -16], [46, 22, 14], [72, 4, -12]].map(([right, bottom, angle], i) => <Paw key={right} className="absolute hidden w-[18px] sm:block" style={{ right, bottom: 18 + bottom, rotate: `${angle - 30}deg`, ...delay(0.4 + i * 0.16) }} />)}
          {sent ? <div role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center">
            <Bunny name="faceHappy" decorative className="w-[90px]" />
            <h2 className="mt-4 font-display text-[32px] font-bold tracking-tight">{t('Teşekkürler', 'Thank you')}<Dot mark="!" /></h2>
            <p className="mt-2 max-w-sm text-[16px] leading-relaxed text-muted">{t('E-posta uygulaman mesajınla birlikte açılmış olmalı. Açılmadıysa doğrudan', 'Your email app should have opened with your message. If it didn’t, write to us directly at')} <a className="font-semibold text-ink underline" href={`mailto:${studio.email}`}>{studio.email}</a>{t(' adresine yazabilirsin.', '.')}</p>
            <button type="button" onClick={() => setSent(false)} className="squish mt-5 min-h-11 rounded-full border border-[#c9ae92] px-5 text-[14px] font-semibold hover:bg-[#f2e3d0]">{t('Yeni mesaj yaz', 'Write another message')}</button>
          </div> : <form onSubmit={submit} className="space-y-5">
            <h2 className="font-display text-[28px] font-bold tracking-tight">{t('Bize yaz', 'Write to us')}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-[14px] font-semibold">{t('Adın', 'Your name')}<input required name="name" autoComplete="name" className={field} /></label>
              <label className="block text-[14px] font-semibold">{t('E-posta adresin', 'Your email')}<input required type="email" name="email" autoComplete="email" className={field} /></label>
            </div>
            <label className="block text-[14px] font-semibold">{t('Konu', 'Topic')}
              <select name="topic" className={`${field} appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23493329%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11`}>{topics.map(topic => <option key={topic}>{topic}</option>)}</select>
            </label>
            <label className="block text-[14px] font-semibold">{t('Mesajın', 'Your message')}<textarea required name="message" rows={5} className={`${field} resize-y`} placeholder={t('Merhaba tavşanlar…', 'Hello, rabbits…')} /></label>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="submit" className={pill}>{t('Gönder', 'Send')} <span aria-hidden="true">→</span></button>
              <p className="text-[13px] text-muted">{t('E-posta uygulamanı mesajınla birlikte açar.', 'Opens your email app with your message.')}</p>
            </div>
          </form>}
        </div>
      </div>
    </section>
  </>
}
