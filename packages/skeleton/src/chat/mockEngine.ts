/**
 * Mock_Mode reply engine (Requirements 4.1, 4.2, 4.3, 10.5).
 *
 * `mockReply` is a pure, deterministic-per-input function: same inputs
 * always yield the same reply, no timers or randomness inside — the
 * sub-second delay is applied by the caller (ChatWidget) so the reply
 * itself can be tested synchronously. The language is a parameter, so a
 * language switch applies to the *next* reply immediately.
 *
 * Replies are assembled from Public_Business_Info templates (hours,
 * service names, fleet, packages) in the requested language, and every
 * reply references at least one business fact. App-supplied overrides
 * from `chat.mockReplies[lang]` are matched first and preferred.
 */

import type { BusinessData, ChatConfig, Lang } from '../schema'
import { interpolate } from '../i18n/lookup'

/** Trigger categories the engine distinguishes. */
export type MockTriggerCategory =
  | 'greeting'
  | 'hours'
  | 'price'
  | 'service'
  | 'package'
  | 'fleet'
  | 'general'

/**
 * Keyword sets per category, matched case-insensitively as substrings of
 * the visitor's message. The sets merge en/zh/ms keywords so a visitor may
 * ask in any supported language regardless of the Active_Language.
 */
const TRIGGER_KEYWORDS: Record<MockTriggerCategory, string[]> = {
  greeting: ['hello', 'hi', 'hey', 'good morning', '你好', '嗨', '您好', 'halo', 'selamat pagi', 'hai'],
  hours: [
    'hour', 'hours', 'open', 'opening', 'when are you', 'what time',
    '营业时间', '几点', '营业', '开到',
    'buka', 'waktu', 'jam',
  ],
  price: [
    'price', 'cost', 'how much', 'fee', 'charge', 'rates',
    '价格', '价钱', '多少', '费用', '收费',
    'harga', 'berapa', 'kos', 'bayaran',
  ],
  service: [
    'service', 'services', 'treatment', 'menu', 'offer',
    '服务', '项目', '护理', '做什',
    'servis', 'rawatan', 'perkhidmatan', 'tawaran',
  ],
  package: [
    'package', 'packages', 'tour', 'tours', 'trip', 'itinerary',
    '套餐', '行程', '旅游', '游览',
    'pakej', 'lawatan', 'pelancongan', 'perjalanan',
  ],
  fleet: [
    'car', 'cars', 'vehicle', 'vehicles', 'fleet', 'rent', 'rental', 'drive',
    '租车', '车辆', '车型', '车队', '出租',
    'kereta', 'kenderaan', 'sewa',
  ],
  general: [],
}

/** Filler list separator per language. */
const LIST_SEPARATOR: Record<Lang, string> = { en: ', ', zh: '、', ms: ', ' }

/** Per-language template text for each category. */
const TEMPLATES: Record<MockTriggerCategory, Record<Lang, string>> = {
  greeting: {
    en: 'Hello! Welcome to {siteName}. We offer {servicesLine} and we are open {hours}. How can I help you today?',
    zh: '你好！欢迎来到{siteName}。我们提供{servicesLine}，营业时间为{hours}。请问有什么可以帮您？',
    ms: 'Hai! Selamat datang ke {siteName}. Kami menawarkan {servicesLine} dan kami buka {hours}. Apa yang boleh kami bantu?',
  },
  hours: {
    en: 'Our opening hours are {hours}. You can also reach us at {phone}.',
    zh: '我们的营业时间是{hours}。您也可以拨打{phone}联系我们。',
    ms: 'Waktu operasi kami ialah {hours}. Anda juga boleh hubungi kami di {phone}.',
  },
  price: {
    en: 'Our prices start from {priceFrom}. Popular services include {servicesLine}. Call {phone} for a full quote — we are open {hours}.',
    zh: '我们的价格从{priceFrom}起。热门服务包括{servicesLine}。欢迎致电{phone}获取完整报价，营业时间：{hours}。',
    ms: 'Harga kami bermula dari {priceFrom}. Servis popular termasuk {servicesLine}. Hubungi {phone} untuk sebut harga penuh — kami buka {hours}.',
  },
  service: {
    en: 'Here is what we offer: {servicesLine}. We are open {hours} — call {phone} to book.',
    zh: '我们提供以下服务：{servicesLine}。营业时间为{hours}，欢迎致电{phone}预约。',
    ms: 'Inilah tawaran kami: {servicesLine}. Kami buka {hours} — hubungi {phone} untuk tempahan.',
  },
  package: {
    en: 'Our tour packages include {packagesLine}. Packages start from {packagePrice} — we are open {hours}, call {phone} to reserve.',
    zh: '我们的旅游套餐包括{packagesLine}。套餐价格从{packagePrice}起，营业时间为{hours}，欢迎致电{phone}预订。',
    ms: 'Pakej pelancongan kami termasuk {packagesLine}. Pakej bermula dari {packagePrice} — kami buka {hours}, hubungi {phone} untuk menempah.',
  },
  fleet: {
    en: 'Our rental fleet includes {fleetLine}. Daily rates start from {fleetRate} — call {phone} to reserve; we are open {hours}.',
    zh: '我们的租车车队包括{fleetLine}。日租金从{fleetRate}起，欢迎致电{phone}预订；营业时间：{hours}。',
    ms: 'Armada sewaan kami termasuk {fleetLine}. Kadar harian bermula dari {fleetRate} — hubungi {phone} untuk menempah; kami buka {hours}.',
  },
  general: {
    en: 'Welcome to {siteName}! We offer {servicesLine} and we are open {hours}. Call {phone} or visit us at {address}.',
    zh: '欢迎来到{siteName}！我们提供{servicesLine}，营业时间为{hours}。欢迎致电{phone}或到访{address}。',
    ms: 'Selamat datang ke {siteName}! Kami menawarkan {servicesLine} dan kami buka {hours}. Hubungi {phone} atau lawati kami di {address}.',
  },
}

/** Business-fact footer appended when an override lacks business content. */
const FACT_FOOTER: Record<Lang, string> = {
  en: ' We are open {hours} and offer {servicesLine}.',
  zh: ' 我们的营业时间为{hours}，提供服务包括{servicesLine}。',
  ms: ' Kami buka {hours} dan menawarkan {servicesLine}.',
}

const CATEGORY_ORDER: MockTriggerCategory[] = [
  'greeting',
  'hours',
  'price',
  'package',
  'fleet',
  'service',
  'general',
]

/**
 * Keyword-based, case-insensitive trigger classification. ASCII keywords
 * (en/ms) match on word boundaries so e.g. "hi" inside "think" does not
 * fire; CJK keywords match as substrings (zh has no word boundaries).
 */
function keywordInText(keyword: string, text: string): boolean {
  if (/^[\w ]+$/.test(keyword)) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`(^|\\W)${escaped}(\\W|$)`).test(text)
  }
  return text.includes(keyword)
}

export function classifyTrigger(trigger: string): MockTriggerCategory {
  const text = trigger.toLowerCase()
  for (const category of CATEGORY_ORDER) {
    if (category === 'general') break
    if (TRIGGER_KEYWORDS[category].some((kw) => keywordInText(kw, text))) {
      return category
    }
  }
  return 'general'
}

function listLine(items: string[], lang: Lang): string {
  if (items.length === 0) return ''
  const sep = LIST_SEPARATOR[lang]
  return items.slice(0, 3).join(sep)
}

/** Filler values every template can reference, drawn from Public_Business_Info. */
function buildFacts(businessData: BusinessData, lang: Lang): Record<string, string> {
  const { contact, services, fleet, packages } = businessData

  const servicesLine = listLine(
    services.map((s) => s.name[lang]).filter((n): n is string => Boolean(n)),
    lang,
  )
  const fleetLine =
    fleet
      ? listLine(
          fleet.map((f) => `${f.model} (${f.category})`),
          lang,
        )
      : ''
  const packagesLine =
    packages
      ? listLine(
          packages.map((p) => `${p.title[lang]} · ${p.duration}`),
          lang,
        )
      : ''

  const priceFrom = services.find((s) => s.priceFrom)?.priceFrom
  const packagePrice = packages?.[0]?.priceFrom
  const fleetRate = fleet?.[0]?.dailyRate

  return {
    siteName: businessData.siteName,
    phone: contact.phone,
    address: contact.address[lang],
    hours: contact.hours[lang],
    servicesLine,
    fleetLine,
    packagesLine,
    priceFrom: priceFrom ?? '—',
    packagePrice: packagePrice ?? '—',
    fleetRate: fleetRate ?? '—',
  }
}

/** True when the reply already references a business fact (hours or service name). */
function referencesBusinessFact(
  reply: string,
  businessData: BusinessData,
  lang: Lang,
): boolean {
  if (reply.includes(businessData.contact.hours[lang])) return true
  return businessData.services.some((s) =>
    reply.includes(s.name[lang] ?? '\u0000'),
  )
}

/**
 * Downgrade categories whose data is unavailable so replies never
 * reference facts the business does not have.
 */
function availableCategory(
  category: MockTriggerCategory,
  businessData: BusinessData,
): MockTriggerCategory {
  if (category === 'package' && (!businessData.packages || businessData.packages.length === 0)) {
    return 'service'
  }
  if (category === 'fleet' && (!businessData.fleet || businessData.fleet.length === 0)) {
    return 'service'
  }
  if (category === 'price' && !businessData.services.some((s) => s.priceFrom)) {
    return 'service'
  }
  if (category === 'service' && businessData.services.length === 0) {
    return 'hours'
  }
  return category
}

/**
 * App-supplied override lookup: any `chat.mockReplies[lang]` key that
 * appears (case-insensitively) in the trigger wins over the generated
 * template; the longest matching key is preferred. Returns the raw
 * override template, or undefined.
 */
function matchOverride(
  trigger: string,
  lang: Lang,
  chatConfig?: ChatConfig,
): string | undefined {
  const overrides = chatConfig?.mockReplies[lang]
  if (!overrides) return undefined
  const text = trigger.toLowerCase()
  const matches = Object.entries(overrides)
    .filter(([key]) => text.includes(key.toLowerCase()))
    .sort((a, b) => b[0].length - a[0].length)
  return matches[0]?.[1]
}

/**
 * Build a Mock_Mode canned reply (Requirement 4.2, 4.3).
 *
 * @param businessData Public_Business_Info the reply is assembled from.
 * @param lang        Language of the reply — the Active_Language at the
 *                    moment of asking, applied to this reply directly
 *                    (Requirement 10.5).
 * @param trigger     The visitor's message, matched against en/zh/ms
 *                    keyword sets.
 * @param chatConfig  Optional app chat config; `mockReplies[lang]`
 *                    entries whose key matches the trigger override the
 *                    generated template.
 * @returns A non-empty reply in `lang` referencing at least one
 *          business fact.
 */
export function mockReply(
  businessData: BusinessData,
  lang: Lang,
  trigger: string,
  chatConfig?: ChatConfig,
): string {
  const facts = buildFacts(businessData, lang)

  const override = matchOverride(trigger, lang, chatConfig)
  if (override !== undefined) {
    let reply = interpolate(override, facts)
    if (!referencesBusinessFact(reply, businessData, lang)) {
      reply += interpolate(FACT_FOOTER[lang], facts)
    }
    return reply
  }

  const category = availableCategory(
    classifyTrigger(trigger),
    businessData,
  )
  let reply = interpolate(TEMPLATES[category][lang], facts)

  // Safety net: never return a reply without a business fact.
  if (!referencesBusinessFact(reply, businessData, lang)) {
    reply += interpolate(FACT_FOOTER[lang], facts)
  }
  return reply
}
