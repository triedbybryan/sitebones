/**
 * Server-side entry (`@sitebones/skeleton/server`). Kept separate from the
 * main export surface so serverless bundles never pull in React.
 */
export {
  createChatHandler,
  handleChat,
  parseChatRequest,
  LLM_TIMEOUT_MS,
  MAX_QUESTION_CHARS,
} from './handler'
export type {
  ChatHandlerOptions,
  ChatHandlerResult,
  ChatResponseBody,
  ChatMode,
} from './handler'
export { buildPrompt, buildBusinessFacts, languageDirective, LANGUAGE_NAMES } from './prompt'
export type { BuildPromptInput, PromptTurn } from './prompt'
export { redact, containsSecret, REDACTED } from './redact'
export { createGeminiClient, extractGeminiText } from './llm'
export type { LlmClient, GeminiOptions } from './llm'
