import { createChatHandler } from '@sitebones/skeleton/server'
import type { BusinessData } from '@sitebones/skeleton'

/**
 * Vercel serverless function for `/api/chat`. All logic lives in the
 * skeleton's shared handler; this file only supplies the app's public
 * business info. `LLM_API_Key` is read from the host environment.
 *
 * TODO (Task 10.1/10.2): replace this placeholder with `config/business.ts`
 * and `config/chat.ts`. The data below is fictional and public.
 */
const business: BusinessData = {
  siteName: 'Jalan Tours',
  tagline: {
    en: 'Car rental and day tours from Johor Bahru',
    zh: '新山租车与一日游',
    ms: 'Sewa kereta dan lawatan sehari dari Johor Bahru',
  },
  contact: {
    phone: '+60 7-000 0001',
    email: 'hello@example.com',
    address: {
      en: '2 Jalan Contoh, Johor Bahru',
      zh: '新山 Jalan Contoh 2 号',
      ms: '2 Jalan Contoh, Johor Bahru',
    },
    hours: {
      en: 'Daily 8am to 9pm',
      zh: '每天上午8点至晚上9点',
      ms: 'Setiap hari 8 pagi hingga 9 malam',
    },
  },
  services: [
    {
      id: 'car-rental',
      name: { en: 'Car Rental', zh: '租车服务', ms: 'Sewa Kereta' },
      description: {
        en: 'Self-drive cars by the day.',
        zh: '按日计费的自驾租车。',
        ms: 'Kereta pandu sendiri mengikut hari.',
      },
      priceFrom: 'RM 120/day',
    },
  ],
}

export default createChatHandler({ business })
