export { ChatWidget } from './ChatWidget'
export type { ChatWidgetProps } from './ChatWidget'
export {
  getReply,
  sendChatMessage,
  resolveEndpoint,
  REQUEST_TIMEOUT_MS,
} from './client'
export type {
  ChatMessage,
  ChatReply,
  ChatRequest,
  ChatRequestBody,
  ChatTransportResult,
  MockReplyFn,
  SendChatMessageOptions,
  GetReplyDeps,
} from './client'
export { mockReply, classifyTrigger } from './mockEngine'
export type { MockTriggerCategory } from './mockEngine'
