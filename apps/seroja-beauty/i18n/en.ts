import type { TranslationDict, TranslationKey } from '@sitebones/skeleton'

/**
 * English dictionary: every skeleton TranslationKey plus `app.*` keys
 * specific to Seroja Beauty. zh.ts and ms.ts must keep the same key set.
 */
export const en = {
  // Header / navigation
  'nav.home': 'Home',
  'nav.services': 'Treatments',
  'nav.about': 'Our Team',
  'nav.gallery': 'Gallery',
  'nav.contact': 'Book a Visit',
  'nav.ariaLabel': 'Main navigation',
  'nav.footerAriaLabel': 'Footer navigation',
  // Page shell
  'shell.skipToContent': 'Skip to main content',
  // Hero
  'hero.cta': 'Book an appointment',
  'hero.secondaryCta': 'View treatments',
  // Services
  'services.title': 'Our Treatments',
  'services.subtitle': 'Calm, considered care for your skin, hair and nails.',
  'services.priceFrom': 'From',
  'services.duration': 'Duration',
  'services.bookNow': 'Book this treatment',
  // About
  'about.title': 'Meet the Team',
  'about.subtitle': 'Friendly specialists who take the time to listen.',
  'about.address': 'Find us',
  'about.hours': 'Opening hours',
  'about.meetTeam': 'Our specialists',
  'about.readMore': 'Read more',
  // Gallery
  'gallery.title': 'Inside the Salon',
  'gallery.subtitle': 'A peek at our relaxing space.',
  'gallery.ariaLabel': 'Salon photo gallery',
  // Contact / enquiry form
  'contact.title': 'Book a Visit',
  'contact.subtitle': 'Send us a message and we will confirm your appointment shortly.',
  'contact.name': 'Your name',
  'contact.namePlaceholder': 'e.g. Siti Nurhaliza',
  'contact.email': 'Email',
  'contact.emailPlaceholder': 'you@example.com',
  'contact.message': 'Preferred treatment and time',
  'contact.messagePlaceholder': 'e.g. Rose facial on Saturday afternoon',
  'contact.send': 'Request booking',
  'contact.sending': 'Sending…',
  'contact.success': 'Thank you! We have received your request and will reply soon.',
  'contact.error': 'Please check the highlighted fields and try again.',
  'contact.phone': 'Phone',
  'contact.whatsapp': 'WhatsApp',
  'contact.address': 'Address',
  'contact.hours': 'Hours',
  'contact.map': 'View on map',
  'contact.required': 'This field is required',
  // Footer
  'footer.copyright': '© {year} {site}. All rights reserved.',
  'footer.followUs': 'Follow us',
  'footer.madeWith': 'Built with SiteBones',
  // Chat widget
  'chat.title': 'Salon assistant',
  'chat.open': 'Open chat',
  'chat.close': 'Close chat',
  'chat.placeholder': 'Ask about treatments, hours or booking…',
  'chat.send': 'Send',
  'chat.welcome': 'Hello! I am the Seroja Beauty front-desk assistant. How can I help you today?',
  'chat.mockNote': 'Demo mode: replies are pre-written from our salon information.',
  'chat.offlineNote': 'You appear to be offline. Showing a saved reply.',
  'chat.ariaLabel': 'Chat with the salon assistant',
  'chat.logAriaLabel': 'Chat messages',
  // Language switcher
  'language.label': 'Language',
  'language.ariaLabel': 'Choose language',
  // App-specific
  'app.hero.eyebrow': 'Johor Bahru · Beauty & Wellness',
  'app.team.title': 'Meet the Team',
  'app.team.subtitle': 'Friendly specialists who take the time to listen.',
  'app.services.note': 'Prices are a guide and may vary by treatment add-ons.',
  'app.booking.note': 'Walk-ins are welcome, but appointments get priority.',
} satisfies Record<TranslationKey, string> & TranslationDict
