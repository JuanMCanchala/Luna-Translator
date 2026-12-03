import { useEffect, useState } from 'react'
import { getAppLanguage, observeAppLanguage, setAppLanguage, type AppLanguage } from '../lib/i18n'

export default function LanguageControl() {
  const [language, setLanguage] = useState<AppLanguage>(getAppLanguage)
  useEffect(() => {\n    document.documentElement.lang = language\n    return observeAppLanguage(language)\n  }, [language])
  function change(next: AppLanguage) {
    setLanguage(next)
    setAppLanguage(next)
  }
  return <label className="app-language-control" aria-label="Interface language">
    <span className="app-language-control__label">{language === 'zh-CN' ? '界面语言' : language === 'de' ? 'Sprache' : 'Language'}</span>
    <select value={language} onChange={event => change(event.target.value as AppLanguage)}>
      <option value="zh-CN">简体中文</option>
      <option value="en">English</option>
      <option value="de">Deutsch</option>
    </select>
  </label>
}
