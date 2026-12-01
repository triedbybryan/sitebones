/**
 * Unit tests for the mock reply engine (Requirements 4.1, 4.2, 4.3, 10.5).
 * The property-based coverage lives in chat.mock.spec.ts (task 6.4).
 */
import { describe, expect, it } from 'vitest'
import { classifyTrigger, mockReply } from '../src/chat/mockEngine'
import { mockReply as publicMockReply } from '../src/index'
import type { BusinessData, ChatConfig, Lang } from '../src/schema'

const LANGS: Lang[] = ['en', 'zh', 'ms']

const business: BusinessData = {
  siteName: 'Jalan Tours',
  tagline: { en: 'Drive the island', zh: '环岛自驾', ms: 'Pandu pulau ini' },
  contact: {
    phone: '+60 12-345 6789',
    email: 'hello@jalantours.example',
    address: {
      en: '12 Beach Road, Penang',
      zh: '槟城海滩路12号',
      ms: '12 Jalan Pantai, Pulau Pinang',
    },
    hours: {
      en: 'Mon-Sun 9am-6pm',
      zh: '周一至周日 上午9点至下午6点',
      ms: 'Isnin-Ahad 9pagi-6petang',
    },
  },
  services: [
    {
      id: 'day-tour',
      name: { en: 'Island Day Tour', zh: '海岛一日游', ms: 'Lawatan Hari Pulau' },
      description: {
        en: 'Full-day guided tour',
        zh: '全天导览',
        ms: 'Lawatan berpandu sepenuh hari',
      },
      priceFrom: 'RM 180',
    },
    {
      id: 'airport-transfer',
      name: { en: 'Airport Transfer', zh: '机场接送', ms: 'Penghantaran Lapangan Terbang' },
      description: {
        en: 'Door-to-door transfer',
        zh: '门到门接送',
        ms: 'Penghantaran pintu ke pintu',
      },
      priceFrom: 'RM 90',
    },
  ],
  fleet: [
    {
      id: 'vios',
      model: 'Toyota Vios',
      category: 'economy',
      seats: 5,
      dailyRate: 'RM 150/day',
      features: { en: ['Bluetooth'], zh: ['蓝牙'], ms: ['Bluetooth'] },
    },
    {
      id: 'crv',
      model: 'Honda CR-V',
      category: 'suv',
      seats: 7,
      dailyRate: 'RM 280/day',
      features: { en: ['4WD'], zh: ['四驱'], ms: ['4WD'] },
    },
  ],
  packages: [
    {
      id: 'langkawi-3d2n',
      title: { en: 'Langkawi 3D2N', zh: '兰卡威三天两夜', ms: 'Langkawi 3H2M' },
      duration: '3D2N',
      itinerary: {
        en: ['Day 1: arrive', 'Day 2: island hopping'],
        zh: ['第一天：抵达', '第二天：跳岛游'],
        ms: ['Hari 1: tiba', 'Hari 2: lawatan pulau'],
      },
      priceFrom: 'RM 650',
    },
  ],
}

const overrides: ChatConfig = {
  mockReplies: {
    en: { vip: 'VIP members get 10% off. We are open {hours}.' },
    zh: { 贵宾: '贵宾客户享九折优惠。营业时间：{hours}。' },
    ms: { 'promosi istimewa': 'Promosi istimewa ada! Kami buka {hours}.' },
  },
}

describe('mockReply (Requirements 4.1, 4.2)', () => {
  it.each(LANGS)('returns a non-empty reply in %s', (lang) => {
    for (const trigger of ['hello', 'what are your hours?', '我想租车', 'berapa harga']) {
      const reply = mockReply(business, lang, trigger)
      expect(reply.length).toBeGreaterThan(0)
    }
  })

  it.each(LANGS)('references the hours string or a service name in %s', (lang) => {
    const reply = mockReply(business, lang, 'tell me about your company')
    const references =
      reply.includes(business.contact.hours[lang]) ||
      business.services.some((s) => reply.includes(s.name[lang]))
    expect(references).toBe(true)
  })

  it('applies the language to the reply directly (next reply after a switch, Requirement 10.5)', () => {
    const en = mockReply(business, 'en', 'hello')
    const zh = mockReply(business, 'zh', 'hello')
    const ms = mockReply(business, 'ms', 'hello')
    expect(en).toContain(business.contact.hours.en)
    expect(zh).toContain(business.contact.hours.zh)
    expect(ms).toContain(business.contact.hours.ms)
  })

  it('produces different replies for different languages', () => {
    const replies = LANGS.map((lang) => mockReply(business, lang, 'hello'))
    expect(new Set(replies).size).toBe(LANGS.length)
  })

  it('is deterministic: same inputs yield the same reply', () => {
    const first = mockReply(business, 'zh', '多少钱')
    const second = mockReply(business, 'zh', '多少钱')
    expect(first).toBe(second)
  })

  it('is exported from the package public API', () => {
    expect(publicMockReply).toBe(mockReply)
  })
})

describe('trigger matching (Requirement 4.3)', () => {
  it.each([
    ['hello there', 'greeting'],
    ['What are your opening hours?', 'hours'],
    ['你们的营业时间是什么？', 'hours'],
    ['jam buka macam mana?', 'hours'],
    ['How much does it cost?', 'price'],
    ['这个多少钱？', 'price'],
    ['berapa harga sewa?', 'price'],
    ['What services do you offer?', 'service'],
    ['你们有什么服务？', 'service'],
    ['Show me your tour packages', 'package'],
    ['有什么旅游套餐？', 'package'],
    ['pakej lawatan apa ada?', 'package'],
    ['I want to rent a car', 'fleet'],
    ['我想租车', 'fleet'],
    ['kereta apa boleh sewa?', 'fleet'],
    ['random unrelated words', 'general'],
  ])('classifies %s as %s', (trigger, expected) => {
    expect(classifyTrigger(trigger)).toBe(expected)
  })

  it('an hours question returns a reply containing the hours string', () => {
    const reply = mockReply(business, 'ms', 'what time do you open?')
    expect(reply).toContain(business.contact.hours.ms)
  })

  it('a fleet question lists fleet models with daily rates', () => {
    const reply = mockReply(business, 'en', 'what cars can I rent?')
    expect(reply).toContain('Toyota Vios')
    expect(reply).toContain('RM 150/day')
  })

  it('a package question lists package titles', () => {
    const reply = mockReply(business, 'zh', '介绍一下你们的旅游套餐')
    expect(reply).toContain('兰卡威三天两夜')
    expect(reply).toContain('3D2N')
  })

  it('a price question quotes a starting price', () => {
    const reply = mockReply(business, 'en', 'how much are tours?')
    expect(reply).toContain('RM 180')
  })

  it('a trigger in one language still answers in the reply language', () => {
    const reply = mockReply(business, 'en', '我想租车') // zh trigger, en reply
    expect(reply).toContain('Toyota Vios')
    expect(reply).toMatch(/we are open/i)
  })

  it('downgrades fleet/package questions to services for a salon-like business', () => {
    const salon: BusinessData = {
      ...business,
      fleet: undefined,
      packages: undefined,
    }
    const reply = mockReply(salon, 'en', 'what cars do you have?')
    expect(reply).toContain(business.contact.hours.en)
    // Downgraded: no fleet data may leak into the salon reply.
    expect(reply).not.toContain('RM 150/day')
    expect(reply).not.toContain('Toyota Vios')
  })
})

describe('mockReplies overrides (Requirement 4.1, design ChatConfig)', () => {
  it('prefers an app-supplied override when its key appears in the trigger', () => {
    const reply = mockReply(business, 'en', 'do you have a VIP program?', overrides)
    expect(reply).toContain('VIP members get 10% off')
  })

  it('interpolates placeholders inside overrides', () => {
    const reply = mockReply(business, 'en', 'do you have a VIP program?', overrides)
    expect(reply).toContain(business.contact.hours.en)
  })

  it('matches zh and ms override keys too', () => {
    expect(mockReply(business, 'zh', '贵宾有优惠吗', overrides)).toContain('九折优惠')
    expect(mockReply(business, 'ms', 'ada promosi istimewa?', overrides)).toContain(
      'Promosi istimewa',
    )
  })

  it('appends a business fact when the override lacks one', () => {
    const bare: ChatConfig = {
      mockReplies: {
        en: { hello: 'Hey there, thanks for stopping by!' },
        zh: {},
        ms: {},
      },
    }
    const reply = mockReply(business, 'en', 'hello friend', bare)
    expect(reply).toContain('Hey there, thanks for stopping by!')
    expect(reply).toContain(business.contact.hours.en)
  })

  it('falls back to the generated template when no override key matches', () => {
    const reply = mockReply(business, 'en', 'what are your hours?', overrides)
    expect(reply).toContain(business.contact.hours.en)
    expect(reply).not.toContain('VIP')
  })
})
