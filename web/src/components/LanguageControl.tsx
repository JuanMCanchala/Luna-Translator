import { useEffect, useState } from 'react'
import {
  getAppLanguage,
  setAppLanguage,
  observeAppLanguage,
} from '../lib/i18n'

export default function LanguageControl() {
  const [language, setLanguage] = useState(getAppLanguage())

  useEffect(() => {
    document.documentElement.lang = language
    return observeAppLanguage(language)
  }, [language])

  return (
    <select
      value={language}
      onChange={(event) => {
        const nextLanguage = event.target.value
        setLanguage(nextLanguage)
        setAppLanguage(nextLanguage)
      }}
      aria-label="Language"
    >
      <option value="zh-CN">简体中文</option>
      <option value="en">English</option>
      <option value="de">Deutsch</option>
    </select>
  )
}
