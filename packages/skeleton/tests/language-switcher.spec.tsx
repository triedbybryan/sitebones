// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { I18nProvider, LanguageSwitcher, LANG_STORAGE_KEY } from '../src'
import type { Translations } from '../src'

/** Minimal app-supplied translations covering the keys the switcher uses. */
const translations: Translations = {
  en: { 'language.label': 'Language', 'language.ariaLabel': 'Select language' },
  zh: { 'language.label': '语言', 'language.ariaLabel': '选择语言' },
  ms: { 'language.label': 'Bahasa', 'language.ariaLabel': 'Pilih bahasa' },
}

function renderSwitcher() {
  return render(
    <I18nProvider translations={translations}>
      <LanguageSwitcher />
    </I18nProvider>,
  )
}

function getSelect(): HTMLSelectElement {
  return screen.getByRole('combobox') as HTMLSelectElement
}

afterEach(() => {
  cleanup()
  localStorage.clear()
})

/**
 * Unit tests for the Language_Switcher (Requirements 2.2, 4.4, 8.2).
 * The component runs under the real I18nProvider — no mocks — so a
 * change event exercises the real setLang → persist → re-render path.
 */
describe('LanguageSwitcher', () => {
  it('renders a labeled select with the three language endonyms', () => {
    renderSwitcher()

    const select = getSelect()
    expect(select.tagName).toBe('SELECT')

    // Visible label is associated with the control and comes from t().
    const label = screen.getByText('Language')
    expect(label.getAttribute('for')).toBe(select.id)

    // All three supported languages are offered, in order.
    expect(
      Array.from(select.options).map((option) => option.value),
    ).toEqual(['en', 'zh', 'ms'])
    expect(
      Array.from(select.options).map((option) => option.textContent),
    ).toEqual(['English', '简体中文', 'Bahasa Melayu'])
  })

  it('derives its accessible name from translations (aria-label)', () => {
    renderSwitcher()
    expect(getSelect().getAttribute('aria-label')).toBe('Select language')
  })

  it('reflects the active language as the selected value', () => {
    renderSwitcher()
    expect(getSelect().value).toBe('en')
  })

  it('selecting an option switches the language and persists it', async () => {
    renderSwitcher()
    const select = getSelect()

    fireEvent.change(select, { target: { value: 'zh' } })

    await waitFor(() => {
      expect(getSelect().value).toBe('zh')
    })
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('zh')
  })

  it('is keyboard reachable and operable (native select, no mouse-only handlers)', () => {
    const { container } = renderSwitcher()
    const select = getSelect()

    // Focusable: not disabled, not removed from tab order.
    expect(select.disabled).toBe(false)
    expect(select.tabIndex).not.toBe(-1)

    select.focus()
    expect(document.activeElement).toBe(select)

    // Value can be changed without any mouse-specific interaction.
    fireEvent.change(select, { target: { value: 'ms' } })
    expect(getSelect().value).toBe('ms')
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('ms')

    // The only interaction handler is the standard change event.
    const changeHandlers = container.querySelectorAll('[onclick]')
    expect(changeHandlers.length).toBe(0)
  })

  it('re-labels itself when the active language changes', async () => {
    renderSwitcher()
    const select = getSelect()

    fireEvent.change(select, { target: { value: 'zh' } })

    await waitFor(() => {
      expect(screen.getByText('语言')).toBeTruthy()
    })
    expect(select.getAttribute('aria-label')).toBe('选择语言')
  })
})
