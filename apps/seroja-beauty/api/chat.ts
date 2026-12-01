import type { IncomingMessage, ServerResponse } from 'node:http'

/**
 * Serverless chat endpoint for Vercel (`/api/chat`).
 *
 * Placeholder: reads no LLM key yet. When no `LLM_API_Key` is present, it
 * self-detects and returns mock-equivalent replies (Requirement 5.5). The
 * live LLM mode and prompt assembly from public Business_Data are wired in
 * a later task.
 */
export default function handler(req: IncomingMessage, res: ServerResponse): void {
  res.statusCode = 200
  res.setHeader('content-type', 'application/json')
  res.end(
    JSON.stringify({
      reply: {
        en: 'Thank you for your message! (mock reply)',
        zh: '感谢您的留言！（模拟回复）',
        ms: 'Terima kasih atas mesej anda! (balasan olok-olok)',
      },
      mode: 'mock',
    }),
  )
}
