import type { TranslationDict, TranslationKey } from '@sitebones/skeleton'

/**
 * 简体中文词典：与 en.ts 保持完全相同的键集合。
 */
export const zh = {
  // Header / navigation
  'nav.home': '首页',
  'nav.services': '服务',
  'nav.about': '关于我们',
  'nav.gallery': '图集',
  'nav.contact': '咨询',
  'nav.ariaLabel': '主导航',
  'nav.footerAriaLabel': '页脚导航',
  // Page shell
  'shell.skipToContent': '跳到主要内容',
  // Hero
  'hero.cta': '规划我的行程',
  'hero.secondaryCta': '查看服务',
  // Services
  'services.title': '租车与旅游',
  'services.subtitle': '租车、参加一日游，或交给我们来开车。',
  'services.priceFrom': '起价',
  'services.duration': '时长',
  'services.bookNow': '立即咨询',
  // About
  'about.title': '关于 Jalan Tours',
  'about.subtitle': '熟悉柔佛道路的本地司机与导游。',
  'about.address': '联系地址',
  'about.hours': '营业时间',
  'about.meetTeam': '我们的团队',
  'about.readMore': '了解更多',
  // Gallery
  'gallery.title': '一路风景',
  'gallery.subtitle': '我们的车队与柔佛各地的热门景点。',
  'gallery.ariaLabel': 'Jalan Tours 图集',
  // Contact / enquiry form
  'contact.title': '立即咨询',
  'contact.subtitle': '告诉我们日期、人数以及想要的车辆或行程，我们会回复报价。',
  'contact.name': '您的姓名',
  'contact.namePlaceholder': '例如：林大伟',
  'contact.email': '电子邮件',
  'contact.emailPlaceholder': 'you@example.com',
  'contact.message': '日期、人数及车辆或行程',
  'contact.messagePlaceholder': '例如：6人，6月12–14日，迪沙鲁海岸之旅',
  'contact.send': '发送咨询',
  'contact.sending': '发送中…',
  'contact.success': '谢谢！我们已收到您的咨询，很快会发送报价。',
  'contact.error': '请检查标出的字段后重试。',
  'contact.phone': '电话',
  'contact.whatsapp': 'WhatsApp',
  'contact.address': '地址',
  'contact.hours': '营业时间',
  'contact.map': '在地图上查看',
  'contact.required': '此项为必填',
  // Footer
  'footer.copyright': '© {year} {site}。保留所有权利。',
  'footer.followUs': '关注我们',
  'footer.madeWith': '由 SiteBones 构建',
  // Chat widget
  'chat.title': '行程助手',
  'chat.open': '打开聊天',
  'chat.close': '关闭聊天',
  'chat.placeholder': '比较车型、行程或询问价格…',
  'chat.send': '发送',
  'chat.welcome': '您好！我是 Jalan Tours 助手。告诉我人数和计划，我来帮您比较车型和行程。',
  'chat.mockNote': '演示模式：回复为根据公开信息预先编写的内容。',
  'chat.offlineNote': '您似乎已离线，正在显示已保存的回复。',
  'chat.ariaLabel': '与行程助手聊天',
  'chat.logAriaLabel': '聊天消息',
  // Language switcher
  'language.label': '语言',
  'language.ariaLabel': '选择语言',
  // App-specific
  'app.hero.eyebrow': '新山 · 租车与一日游',
  'app.fleet.title': '我们的车队',
  'app.fleet.subtitle': '按座位数和日租金比较车型。',
  'app.fleet.seats': '座位',
  'app.fleet.perDay': '日租金',
  'app.fleet.category.economy': '经济型',
  'app.fleet.category.suv': 'SUV',
  'app.fleet.category.van': '商务车',
  'app.fleet.category.luxury': '豪华型',
  'app.fleet.reserve': '预订此车',
  'app.packages.title': '旅游套餐',
  'app.packages.subtitle': '由本地司机兼导游带领的现成行程。',
  'app.packages.itinerary': '行程安排',
  'app.packages.from': '起价',
  'app.packages.enquire': '咨询此行程',
  'app.fleet.note': '租金仅供参考，含保险，油费和过路费另计。',
  'app.enquiry.note': '我们会在一个工作日内回复。',
} satisfies Record<TranslationKey, string> & TranslationDict
