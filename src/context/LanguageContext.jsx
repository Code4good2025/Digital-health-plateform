import React, { useState } from 'react'
import { LanguageContext } from './LanguageContextCore'
import { translations } from './translations'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const t = (key) => {
    return (translations[lang] && translations[lang][key]) || translations.en[key] || key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
