import { createChatHandler } from '@sitebones/skeleton/server'
import type { BusinessData } from '@sitebones/skeleton'

/**
 * Vercel serverless function for `/api/chat`. All logic lives in the
 * skeleton's shared handler; this file only supplies the app's public
 * business info. `LLM_API_Key` is read from the host environment.
 *
 * TODO (Task 9.1/9.2): replace this placeholder with `config/business.ts`
 * and `config/chat.ts`. The data below is fictional and public.
 */
const business: BusinessData = {
  siteName: 'Seroja Beauty',
  tagline: {
    en: 'Soft, elegant beauty care in Johor Bahru',
    zh: '新山柔和优雅的美容护理',
    ms: 'Rawatan kecantikan lembut dan elegan di Johor Bahru',
  },
  contact: {
    phone: '+60 7-000 0000',
    email: 'hello@example.com',
    address: {
      en: '1 Jalan Contoh, Johor Bahru',
      zh: '新山 Jalan Contoh 1 号',
      ms: '1 Jalan Contoh, Johor Bahru',
    },
    hours: {
      en: 'Daily 10am to 8pm',
      zh: '每天上午10点至晚上8点',
      ms: 'Setiap hari 10 pagi hingga 8 malam',
    },
  },
  services: [
    {
      id: 'facial',
      name: { en: 'Signature Facial', zh: '招牌面部护理', ms: 'Facial Signature' },
      description: {
        en: 'A relaxing deep-cleansing facial.',
        zh: '舒缓的深层清洁面部护理。',
        ms: 'Facial pembersihan mendalam yang menenangkan.',
      },
      priceFrom: 'RM 120',
    },
  ],
}

export default createChatHandler({ business })
