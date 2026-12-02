import { describe, expect, it } from 'vitest'
import { normalizeShowcaseSourceLanguage, showcaseSourceLanguages, sourceLanguagesForProvider } from './showcasePreferences'

describe('German source language support', () => {
  it('preserves German as a saved solo source language', () => {
    expect(normalizeShowcaseSourceLanguage('de')).toBe('de')
  })

  it('does not add German to the shared duo source-language list', () => {
    expect(showcaseSourceLanguages).not.toContain('de')
  })

  it('exposes German for a community Aliyun provider when configured', () => {
    expect(sourceLanguagesForProvider(['zh', 'en', 'de'], true, 'aliyun', ['zh', 'en'])).toEqual(['zh', 'en', 'de'])
  })

  it('hides German for other community providers', () => {
    expect(sourceLanguagesForProvider(['zh', 'en', 'de'], true, 'luna', ['zh', 'en'])).toEqual(['zh', 'en'])
    expect(sourceLanguagesForProvider(['zh', 'en', 'de'], true, 'demo', ['zh', 'en'])).toEqual(['zh', 'en'])
  })

  it('keeps configured source languages outside the community provider policy', () => {
    expect(sourceLanguagesForProvider(['zh', 'en', 'de'], false, 'luna', ['zh', 'en'])).toEqual(['zh', 'en', 'de'])
  })
})
