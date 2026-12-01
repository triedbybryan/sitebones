import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import type { BusinessData, ChatConfig } from '../schema'
import { getReply } from './client'
import type { ChatMessage, ChatReply, MockReplyFn } from './client'
import { mockReply as defaultMockReply } from './mockEngine'

/** A log entry: the wire-level message shape plus a render key. */
interface LoggedMessage extends ChatMessage {
  id: number
}

/**
 * Mock_Mode replies are instant canned strings; a short delay keeps the
 * UX conversational while staying well inside the 1s bound
 * (Requirement 4.2).
 */
const MOCK_DELAY_MS = 250

export interface ChatWidgetProps {
  /** Business_Data — feeds Public_Business_Info to the reply engine. */
  business: BusinessData
  /** Chat config: mock reply overrides, public-info prompt. */
  chat?: ChatConfig
  /**
   * Serverless Chat_Function endpoint. Unset (or overridden by the
   * `SITEBONES_CHAT_ENDPOINT` window global) means Mock_Mode
   * (Requirement 4.1).
   */
  endpoint?: string
  /** Test seam for the mock engine; defaults to the real engine. */
  mockReplyFn?: MockReplyFn
}

/**
 * Chat_Widget UI (Requirements 4.4, 8.2).
 *
 * - Floating toggle button, fixed-position and keyboard reachable,
 *   expanding/collapsing the panel with proper `aria-expanded` /
 *   `aria-controls` wiring.
 * - The message log is a `role="log"` region with `aria-live="polite"`
 *   so screen readers announce new messages (Requirement 4.4).
 * - Fully keyboard operable: Enter submits the form (native submit
 *   behaviour), Escape closes the panel, focus moves into the input on
 *   open and back to the toggle button on close (Requirement 8.2).
 * - Every display string — toggle label, title, placeholder, send
 *   button, aria labels, welcome and notes — comes from `t()`, so the
 *   whole widget re-renders in the Active_Language (Requirement 10.5).
 * - Replies flow through the `getReply` integration seam in
 *   ./client.ts (live /api/chat → mock engine fallback); the request
 *   body only ever contains `{ question, lang, history }` — never the
 *   LLM_API_Key (Requirement 5.6).
 */
export function ChatWidget({
  business,
  chat,
  endpoint,
  mockReplyFn = defaultMockReply,
}: ChatWidgetProps): JSX.Element {
  const { t, lang } = useI18n()

  const panelId = useId()
  const inputId = useId()

  const buttonRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<LoggedMessage[]>([])
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const nextId = useRef(1)

  // Focus management (Requirement 8.2): opening the panel moves focus
  // into the text input.
  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  const closePanel = useCallback(() => {
    setOpen(false)
    // Return focus to the toggle button so keyboard users are not
    // dropped at the top of the document.
    buttonRef.current?.focus()
  }, [])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closePanel()
      }
    },
    [closePanel],
  )

  const appendMessage = useCallback(
    (role: ChatMessage['role'], text: string) => {
      setMessages((current) => [
        ...current,
        { id: nextId.current++, role, text },
      ])
    },
    [],
  )

  const renderReply = useCallback(
    (reply: ChatReply) => {
      appendMessage('assistant', reply.reply)
      if (reply.source === 'mock') {
        setNote(t('chat.mockNote'))
      } else if (reply.source === 'local-fallback') {
        setNote(t('chat.offlineNote'))
      }
      setSending(false)
    },
    [appendMessage, t],
  )

  const handleSend = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const question = draft.trim()
      if (!question || sending) {
        return
      }

      const history = messages
      appendMessage('visitor', question)
      setDraft('')
      setNote(null)
      setSending(true)

      // Language is captured at send time; a mid-flight switch applies
      // to the next reply (Requirement 10.5).
      const reply = await getReply({
        business,
        lang,
        question,
        history,
        mockReply: mockReplyFn,
        chatConfig: chat,
        endpoint,
      })

      if (reply.source === 'live') {
        renderReply(reply)
      } else {
        // Mock_Mode: short conversational delay inside the 1s bound
        // (Requirement 4.2).
        setTimeout(() => renderReply(reply), MOCK_DELAY_MS)
      }
    },
    [
      appendMessage,
      business,
      chat,
      draft,
      endpoint,
      lang,
      messages,
      mockReplyFn,
      renderReply,
      sending,
    ],
  )

  // The welcome message is derived, not stored, so it re-renders in the
  // Active_Language whenever the visitor switches languages.
  const welcome: LoggedMessage = {
    id: 0,
    role: 'assistant',
    text: t('chat.welcome'),
  }
  const log: LoggedMessage[] = [welcome, ...messages]

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t('chat.open')}
        aria-expanded={open}
        aria-controls={panelId}
        className="fixed bottom-4 right-4 z-50 rounded-full bg-primary px-4 py-3 font-display text-surface shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        {t('chat.open')}
      </button>

      {open && (
        <section
          id={panelId}
          aria-label={t('chat.ariaLabel')}
          onKeyDown={handleKeyDown}
          className="fixed bottom-20 right-4 z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col rounded-lg bg-surface shadow-xl"
        >
          <header className="flex items-center justify-between gap-2 border-b border-body/10 px-4 py-3">
            <h2 className="font-display text-lg font-semibold text-body">
              {t('chat.title')}
            </h2>
            <button
              type="button"
              onClick={closePanel}
              aria-label={t('chat.close')}
              className="rounded-md px-2 py-1 text-lg leading-none text-body hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              ×
            </button>
          </header>

          {/* Announced to screen readers as messages arrive. */}
          <div
            role="log"
            aria-live="polite"
            aria-label={t('chat.logAriaLabel')}
            className="max-h-72 flex-1 overflow-y-auto px-4 py-3"
          >
            <ul className="space-y-2">
              {log.map((message) => (
                <li
                  key={message.id}
                  className={
                    message.role === 'visitor'
                      ? 'ml-8 rounded-md bg-primary/10 text-right text-body'
                      : 'mr-8 rounded-md bg-surface text-body'
                  }
                >
                  <span className="block px-3 py-2 text-sm">{message.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {note && (
            <p className="px-4 pb-1 text-xs italic text-body/70">{note}</p>
          )}

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-body/10 px-4 py-3"
          >
            <label htmlFor={inputId} className="sr-only">
              {t('chat.title')}
            </label>
            <input
              id={inputId}
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={t('chat.placeholder')}
              autoComplete="off"
              className="flex-1 rounded-md border border-body/20 bg-surface px-3 py-2 text-sm text-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            />
            <button
              type="submit"
              disabled={sending}
              className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60"
            >
              {t('chat.send')}
            </button>
          </form>
        </section>
      )}
    </>
  )
}
