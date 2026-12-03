import { createChatHandler } from '@sitebones/skeleton/server'
import { business } from '../config/business'
import { chat } from '../config/chat'
/**
 * Vercel serverless function for `/api/chat`. All logic lives in the
 * skeleton's shared handler; this file only supplies the tours company's
 * public business info and chat persona. The LLM key is read from the host
 * environment by the handler and never appears in source.
 */
export default createChatHandler({ business, chat })
