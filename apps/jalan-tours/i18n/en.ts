import type { TranslationDict, TranslationKey } from '@sitebones/skeleton'

/**
 * English dictionary: every skeleton TranslationKey plus `app.*` keys
 * specific to Jalan Tours. zh.ts and ms.ts must keep the same key set.
 */
export const en = {
  // Header / navigation
  'nav.home': 'Home',
  'nav.services': 'Services',
  'nav.about': 'About',
  'nav.gallery': 'Gallery',
  'nav.contact': 'Enquire',
  'nav.ariaLabel': 'Main navigation',
  'nav.footerAriaLabel': 'Footer navigation',
  // Page shell
  'shell.skipToContent': 'Skip to main content',
  // Hero
  'hero.cta': 'Plan my trip',
  'hero.secondaryCta': 'See what we offer',
  // Services
  'services.title': 'Cars & Tours',
  'services.subtitle': 'Rent a car, join a day tour, or let us drive.',
  'services.priceFrom': 'From',
  'services.duration': 'Duration',
  'services.bookNow': 'Enquire now',
  // About
  'about.title': 'About Jalan Tours',
  'about.subtitle': 'Local drivers and guides who know Johor roads.',
  'about.address': 'Find us',
  'about.hours': 'Opening hours',
  'about.meetTeam': 'Our team',
  'about.readMore': 'Read more',
  // Gallery
  'gallery.title': 'On the Road',
  'gallery.subtitle': 'Our fleet and favourite stops around Johor.',
  'gallery.ariaLabel': 'Jalan Tours photo gallery',
  // Contact / enquiry form
  'contact.title': 'Enquire Now',
  'contact.subtitle': 'Tell us the dates, group size and car or tour you like. We will reply with a quote.',
  'contact.name': 'Your name',
  'contact.namePlaceholder': 'e.g. Daniel Lim',
  'contact.email': 'Email',
  'contact.emailPlaceholder': 'you@example.com',
  'contact.message': 'Dates, group size and car or tour',
  'contact.messagePlaceholder': 'e.g. 6 people, 12–14 June, Desaru Coast Escape',
  'contact.send': 'Send enquiry',
  'contact.sending': 'Sending…',
  'contact.success': 'Thank you! We have received your enquiry and will send a quote soon.',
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
  'chat.title': 'Trip assistant',
  'chat.open': 'Open chat',
  'chat.close': 'Close chat',
  'chat.placeholder': 'Compare cars, tours or ask about prices…',
  'chat.send': 'Send',
  'chat.welcome': 'Hi! I am the Jalan Tours assistant. Tell me your group size and plans, and I will help you compare cars and tours.',
  'chat.mockNote': 'Demo mode: replies are pre-written from our public information.',
  'chat.offlineNote': 'You appear to be offline. Showing a saved reply.',
  'chat.ariaLabel': 'Chat with the trip assistant',
  'chat.logAriaLabel': 'Chat messages',
  // Language switcher
  'language.label': 'Language',
  'language.ariaLabel': 'Choose language',
  // App-specific
  'app.hero.eyebrow': 'Johor Bahru · Car Rental & Day Tours',
  'app.fleet.title': 'Our Fleet',
  'app.fleet.subtitle': 'Compare models by seats and daily rate.',
  'app.fleet.seats': 'Seats',
  'app.fleet.perDay': 'Daily rate',
  'app.fleet.category.economy': 'Economy',
  'app.fleet.category.suv': 'SUV',
  'app.fleet.category.van': 'Van',
  'app.fleet.category.luxury': 'Luxury',
  'app.fleet.reserve': 'Reserve this car',
  'app.packages.title': 'Tour Packages',
  'app.packages.subtitle': 'Ready-made trips with a local driver-guide.',
  'app.packages.itinerary': 'Itinerary',
  'app.packages.from': 'From',
  'app.packages.enquire': 'Enquire about this tour',
  'app.fleet.note': 'Rates are a guide. Insurance is included; fuel and tolls are extra.',
  'app.enquiry.note': 'We reply within one working day.',
} satisfies Record<TranslationKey, string> & TranslationDict
