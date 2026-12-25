import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'tr' | 'en'
/** A piece of copy in both site languages. */
export type Text = { tr: string; en: string }

const STORAGE_KEY = 'omh-lang'
const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: 'tr', setLang: () => {} })

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'tr' || saved === 'en') return saved
  } catch { /* storage unavailable */ }
  return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* storage unavailable */ }
  }, [lang])
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

/** `t('Türkçe', 'English')` for inline copy, `tx(text)` for bilingual content objects. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  const t = (tr: string, en: string) => (lang === 'tr' ? tr : en)
  const tx = (text: Text) => text[lang]
  return { lang, setLang, t, tx }
}
