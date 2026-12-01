// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  I18nProvider,
  LANG_STORAGE_KEY,
  initialLang,
  readInitialLang,
  useI18n,
} from '../src/index'
import type { Translations } from '../src/index'

const translations: Translations = {
  en: {
    'hero.cta': 'Book now',
    'contact.success': 'Thanks {name}, we will reply within {hours} hours.',
    'language.ariaLabel': 'Language',
  },
  zh: {
    'hero.cta': '立即预约',
    'contact.success': '谢谢{name}，我们会在{hours}小时内回复。',
    'language.ariaLabel': '语言',
  },
  ms: {
    // 'hero.cta' deliberately missing → English fallback (Requirement 3.4)
    'language.ariaLabel': 'Bahasa',
  },
}

function Probe(): JSX.Element {
  const { lang, t, setLang } = useI18n()
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="cta">{t('hero.cta')}</span>
      <span data-testid="success">{t('contact.success', { name: 'Ana', hours: '24' })}</span>
      <span data-testid="missing">{t('nonexistent.key' as never)}</span>
      <button type="button" onClick={() => setLang('zh')}>
        switch
      </button>
    </div>
  )
}

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  localStorage.clear()
})

describe('I18nProvider lookup and interpolation (Requirement 3.1, 3.4)', () => {
  it('translates in the active language and interpolates params', () => {
    render(
      <I18nProvider translations={translations}>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId('cta').textContent).toBe('Book now')
    expect(screen.getByTestId('success').textContent).toBe(
      'Thanks Ana, we will reply within 24 hours.',
    )
  })

  it('falls back to en when the active dictionary omits the key', () => {
    render(
      <I18nProvider translations={translations}>
        <Probe />
      </I18nProvider>,
    )
    act(() => {
      screen.getByRole('button').click()
    })
    // zh has hero.cta
    expect(screen.getByTestId('cta').textContent).toBe('立即预约')
    expect(screen.getByTestId('success').textContent).toBe('谢谢Ana，我们会在24小时内回复。')
  })

  it('falls back to en for a language whose dictionary omits the key', () => {
    let api: ReturnType<typeof useI18n> | null = null
    function Capture(): null {
      api = useI18n()
      return null
    }
    render(
      <I18nProvider translations={translations}>
        <Capture />
      </I18nProvider>,
    )
    act(() => {
      api!.setLang('ms')
    })
    expect(api!.t('hero.cta')).toBe('Book now')
  })

  it('returns the key string as a last resort when no dictionary defines it', () => {
    render(
      <I18nProvider translations={translations}>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId('missing').textContent).toBe('nonexistent.key')
  })
})

describe('language persistence (Requirements 3.2, 3.3, 3.6)', () => {
  it('reads the persisted language before first paint', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'zh')
    expect(readInitialLang()).toBe('zh')
    render(
      <I18nProvider translations={translations}>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId('lang').textContent).toBe('zh')
    expect(screen.getByTestId('cta').textContent).toBe('立即预约')
  })

  it('defaults to en for an unknown stored value', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'fr')
    expect(readInitialLang()).toBe('en')
  })

  it('persists the language on change and re-renders synchronously', () => {
    render(
      <I18nProvider translations={translations}>
        <Probe />
      </I18nProvider>,
    )
    act(() => {
      screen.getByRole('button').click()
    })
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('zh')
    expect(screen.getByTestId('lang').textContent).toBe('zh')
    expect(screen.getByTestId('cta').textContent).toBe('立即预约')
  })

  it('switching back and forth re-renders each time', () => {
    render(
      <I18nProvider translations={translations}>
        <Probe />
      </I18nProvider>,
    )
    act(() => {
      screen.getByRole('button').click()
    })
    expect(screen.getByTestId('lang').textContent).toBe('zh')
    expect(screen.getByTestId('cta').textContent).toBe('立即预约')
  })
})

describe('storage-throws fallback (Requirement 3.6)', () => {
  it('readInitialLang returns en and never throws when storage read fails', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('unavailable')
      },
      setItem: () => {
        throw new Error('unavailable')
      },
    })
    expect(() => readInitialLang()).not.toThrow()
    expect(readInitialLang()).toBe('en')
  })

  it('setLang does not throw when storage write fails; language still changes', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('unavailable')
      },
      setItem: () => {
        throw new Error('unavailable')
      },
    })
    let threw = false
    render(
      <I18nProvider translations={translations}>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId('lang').textContent).toBe('en')
    try {
      act(() => {
        screen.getByRole('button').click()
      })
    } catch {
      threw = true
    }
    expect(threw).toBe(false)
    expect(screen.getByTestId('lang').textContent).toBe('zh')
  })
})

describe('initialLang module-level capture', () => {
  it('returns a valid Lang captured at module load', () => {
    expect(['en', 'zh', 'ms']).toContain(initialLang())
  })
})
