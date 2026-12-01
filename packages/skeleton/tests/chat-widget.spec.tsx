// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ChatWidget, I18nProvider, useI18n } from '../src'
import type { BusinessData, Translations } from '../src'

/** App-supplied translations for every `chat.*` key the widget uses. */
const translations: Translations = {
  en: {
    'chat.title': 'Support chat',
    'chat.open': 'Chat with us',
    'chat.close': 'Close chat',
    'chat.placeholder': 'Type your question…',
    'chat.send': 'Send',
    'chat.welcome': 'Hello! How can we help?',
    'chat.mockNote': 'Demo mode: canned replies.',
    'chat.offlineNote': 'You are offline — canned reply.',
    'chat.ariaLabel': 'Customer support chat',
    'chat.logAriaLabel': 'Conversation history',
  },
  zh: {
    'chat.title': '客服聊天',
    'chat.open': '和我们聊天',
    'chat.close': '关闭聊天',
    'chat.placeholder': '输入您的问题…',
    'chat.send': '发送',
    'chat.welcome': '您好！我们能帮您什么？',
    'chat.mockNote': '演示模式：固定回复。',
    'chat.offlineNote': '您目前离线——固定回复。',
    'chat.ariaLabel': '客户支持聊天',
    'chat.logAriaLabel': '对话记录',
  },
  ms: {
    'chat.title': 'Sembang sokongan',
    'chat.open': 'Chat dengan kami',
    'chat.close': 'Tutup sembang',
    'chat.placeholder': 'Taip soalan anda…',
    'chat.send': 'Hantar',
    'chat.welcome': 'Hai! Boleh kami bantu?',
    'chat.mockNote': 'Mod demo: jawapan tetap.',
    'chat.offlineNote': 'Anda luar talian — jawapan tetap.',
    'chat.ariaLabel': 'Sembang sokongan pelanggan',
    'chat.logAriaLabel': 'Sejarah perbualan',
  },
}

const business = {
  siteName: 'Seroja Beauty',
  tagline: { en: 'Soft glow', zh: '柔光', ms: 'Cahaya lembut' },
  contact: {
    phone: '+60 3 1234 5678',
    email: 'hello@seroja.example',
    address: { en: '12 Jalan KL', zh: '吉隆坡路12号', ms: '12 Jalan KL' },
    hours: { en: '9am–6pm', zh: '上午9点–下午6点', ms: '9pg–6ptg' },
  },
  services: [
    {
      id: 'facial',
      name: { en: 'Signature facial', zh: '招牌面部护理', ms: 'Rawatan wajah' },
      description: { en: 'Deep cleanse', zh: '深层清洁', ms: 'Pembersihan' },
    },
  ],
} as BusinessData

/** Switcher probe used to flip the Active_Language inside a test. */
function LangSwitcher(): JSX.Element {
  const { setLang } = useI18n()
  return (
    <button type="button" onClick={() => setLang('zh')}>
      switch
    </button>
  )
}

function renderWidget() {
  return render(
    <I18nProvider translations={translations}>
      <LangSwitcher />
      <ChatWidget business={business} />
    </I18nProvider>,
  )
}

function getToggle(): HTMLButtonElement {
  return screen.getByRole('button', { name: 'Chat with us' })
}

function getForm(): HTMLFormElement {
  const send = screen.getByRole('button', { name: /Send|发送/ })
  return send.closest('form') as HTMLFormElement
}

function getLog(): HTMLElement {
  return screen.getByRole('log')
}

function openPanel() {
  fireEvent.click(getToggle())
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
})

/**
 * Unit tests for the Chat_Widget UI (Requirements 4.4, 8.2): floating
 * toggle, panel with history/input/send, aria-live announcements, and
 * full keyboard operability with focus management. The widget runs
 * against the real i18n provider and the real mock engine — no mocks —
 * with no endpoint configured, i.e. Mock_Mode (Requirement 4.1).
 */
describe('ChatWidget (Requirements 4.4, 8.2)', () => {
  it('renders the floating toggle button with a translated label and no panel', () => {
    renderWidget()

    const toggle = getToggle()
    expect(toggle).toBeTruthy()
    expect(toggle.className).toContain('fixed')
    // Keyboard reachable: focusable, in tab order, not disabled.
    expect(toggle.disabled).toBe(false)
    expect(toggle.tabIndex).not.toBe(-1)
    toggle.focus()
    expect(document.activeElement).toBe(toggle)

    // Panel is not rendered before opening.
    expect(screen.queryByPlaceholderText('Type your question…')).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Support chat' })).toBeNull()
  })

  it('exposes aria-expanded/aria-controls wiring on the toggle', () => {
    renderWidget()

    const toggle = getToggle()
    expect(toggle.getAttribute('aria-controls')).toBeTruthy()
    expect(toggle.getAttribute('aria-expanded')).toBe('false')

    openPanel()
    const panel = document.getElementById(
      toggle.getAttribute('aria-controls') ?? '',
    )
    expect(panel).toBeTruthy()
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
  })

  it('opens the panel, moves focus to the input, and shows the welcome message', () => {
    renderWidget()
    openPanel()

    const input = screen.getByPlaceholderText(
      'Type your question…',
    ) as HTMLInputElement
    expect(screen.getByRole('heading', { name: 'Support chat' })).toBeTruthy()

    // Focus management on open (Requirement 8.2).
    expect(document.activeElement).toBe(input)

    // Welcome message is the first entry of the announced log.
    expect(getLog().textContent).toContain('Hello! How can we help?')
  })

  it('announces new messages through an aria-live="polite" log region', () => {
    renderWidget()
    openPanel()

    const log = getLog()
    expect(log.getAttribute('aria-live')).toBe('polite')
    expect(log.getAttribute('aria-label')).toBe('Conversation history')
  })

  it('closes on Escape and returns focus to the toggle button', () => {
    renderWidget()
    openPanel()

    const toggle = getToggle()
    fireEvent.keyDown(screen.getByPlaceholderText('Type your question…'), {
      key: 'Escape',
    })

    expect(screen.queryByRole('heading', { name: 'Support chat' })).toBeNull()
    expect(document.activeElement).toBe(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
  })

  it('sends via Enter (form submit), shows the visitor message and a business-aware mock reply, and clears the input', async () => {
    renderWidget()
    openPanel()

    const input = screen.getByPlaceholderText(
      'Type your question…',
    ) as HTMLInputElement

    fireEvent.change(input, { target: { value: 'What are your opening hours?' } })
    fireEvent.submit(getForm())

    // Visitor message appears immediately in the announced log.
    expect(getLog().textContent).toContain('What are your opening hours?')

    // Mock reply arrives within the 1s bound and references business info
    // (Requirement 4.2, 4.3): the hours string and/or phone number.
    await waitFor(
      () => {
        expect(getLog().textContent).toContain('9am–6pm')
      },
      { timeout: 1000 },
    )

    // Draft cleared after send.
    expect(input.value).toBe('')

    // Mock mode renders the unobtrusive note from translations.
    expect(screen.getByText('Demo mode: canned replies.')).toBeTruthy()
  })

  it('re-renders UI strings in the Active_Language after a switch', async () => {
    renderWidget()
    openPanel()

    fireEvent.click(screen.getByRole('button', { name: 'switch' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '和我们聊天' })).toBeTruthy()
    })

    // Panel content and welcome message follow the new language.
    expect(screen.getByRole('heading', { name: '客服聊天' })).toBeTruthy()
    expect(getLog().textContent).toContain('您好！我们能帮您什么？')
    expect(
      screen.getByPlaceholderText('输入您的问题…') as HTMLInputElement,
    ).toBeTruthy()
  })

  it('replies in the Active_Language captured at send time (Requirement 10.5)', async () => {
    renderWidget()
    openPanel()

    // Switch language, then send: the next reply must be in Chinese and
    // reference the Chinese business facts.
    fireEvent.click(screen.getByRole('button', { name: 'switch' }))
    const input = screen.getByPlaceholderText(
      '输入您的问题…',
    ) as HTMLInputElement
    fireEvent.change(input, { target: { value: '你们的营业时间是几点？' } })
    fireEvent.submit(getForm())

    await waitFor(
      () => {
        expect(getLog().textContent).toContain('上午9点–下午6点')
      },
      { timeout: 1000 },
    )
    // The mock note also follows the Active_Language.
    expect(screen.getByText('演示模式：固定回复。')).toBeTruthy()
  })
})
