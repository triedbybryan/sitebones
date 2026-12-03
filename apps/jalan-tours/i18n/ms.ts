import type { TranslationDict, TranslationKey } from '@sitebones/skeleton'

/**
 * Kamus Bahasa Malaysia: set kunci mesti sama dengan en.ts.
 */
export const ms = {
  // Header / navigation
  'nav.home': 'Laman Utama',
  'nav.services': 'Perkhidmatan',
  'nav.about': 'Tentang Kami',
  'nav.gallery': 'Galeri',
  'nav.contact': 'Pertanyaan',
  'nav.ariaLabel': 'Navigasi utama',
  'nav.footerAriaLabel': 'Navigasi pengaki',
  // Page shell
  'shell.skipToContent': 'Langkau ke kandungan utama',
  // Hero
  'hero.cta': 'Rancang perjalanan saya',
  'hero.secondaryCta': 'Lihat perkhidmatan',
  // Services
  'services.title': 'Kereta & Lawatan',
  'services.subtitle': 'Sewa kereta, sertai lawatan sehari, atau biar kami memandu.',
  'services.priceFrom': 'Dari',
  'services.duration': 'Tempoh',
  'services.bookNow': 'Buat pertanyaan',
  // About
  'about.title': 'Tentang Jalan Tours',
  'about.subtitle': 'Pemandu dan pemandu pelancong tempatan yang kenal jalan Johor.',
  'about.address': 'Cari kami',
  'about.hours': 'Waktu operasi',
  'about.meetTeam': 'Pasukan kami',
  'about.readMore': 'Baca lagi',
  // Gallery
  'gallery.title': 'Di Atas Jalan',
  'gallery.subtitle': 'Armada kami dan tempat persinggahan kegemaran di sekitar Johor.',
  'gallery.ariaLabel': 'Galeri foto Jalan Tours',
  // Contact / enquiry form
  'contact.title': 'Buat Pertanyaan',
  'contact.subtitle': 'Beritahu kami tarikh, bilangan orang serta kereta atau lawatan pilihan anda. Kami akan membalas dengan sebut harga.',
  'contact.name': 'Nama anda',
  'contact.namePlaceholder': 'cth. Daniel Lim',
  'contact.email': 'E-mel',
  'contact.emailPlaceholder': 'anda@contoh.com',
  'contact.message': 'Tarikh, bilangan orang dan kereta atau lawatan',
  'contact.messagePlaceholder': 'cth. 6 orang, 12–14 Jun, Percutian Pantai Desaru',
  'contact.send': 'Hantar pertanyaan',
  'contact.sending': 'Menghantar…',
  'contact.success': 'Terima kasih! Kami telah menerima pertanyaan anda dan akan menghantar sebut harga tidak lama lagi.',
  'contact.error': 'Sila semak ruangan yang ditandakan dan cuba lagi.',
  'contact.phone': 'Telefon',
  'contact.whatsapp': 'WhatsApp',
  'contact.address': 'Alamat',
  'contact.hours': 'Waktu operasi',
  'contact.map': 'Lihat di peta',
  'contact.required': 'Ruangan ini wajib diisi',
  // Footer
  'footer.copyright': '© {year} {site}. Hak cipta terpelihara.',
  'footer.followUs': 'Ikuti kami',
  'footer.madeWith': 'Dibina dengan SiteBones',
  // Chat widget
  'chat.title': 'Pembantu perjalanan',
  'chat.open': 'Buka sembang',
  'chat.close': 'Tutup sembang',
  'chat.placeholder': 'Bandingkan kereta, lawatan atau tanya harga…',
  'chat.send': 'Hantar',
  'chat.welcome': 'Hai! Saya pembantu Jalan Tours. Beritahu saya bilangan orang dan rancangan anda, dan saya akan bantu bandingkan kereta dan lawatan.',
  'chat.mockNote': 'Mod demo: balasan ditulis lebih awal berdasarkan maklumat awam kami.',
  'chat.offlineNote': 'Anda nampaknya luar talian. Memaparkan balasan tersimpan.',
  'chat.ariaLabel': 'Sembang dengan pembantu perjalanan',
  'chat.logAriaLabel': 'Mesej sembang',
  // Language switcher
  'language.label': 'Bahasa',
  'language.ariaLabel': 'Pilih bahasa',
  // App-specific
  'app.hero.eyebrow': 'Johor Bahru · Sewa Kereta & Lawatan Sehari',
  'app.fleet.title': 'Armada Kami',
  'app.fleet.subtitle': 'Bandingkan model mengikut tempat duduk dan kadar harian.',
  'app.fleet.seats': 'Tempat duduk',
  'app.fleet.perDay': 'Kadar harian',
  'app.fleet.category.economy': 'Ekonomi',
  'app.fleet.category.suv': 'SUV',
  'app.fleet.category.van': 'Van',
  'app.fleet.category.luxury': 'Mewah',
  'app.fleet.reserve': 'Tempah kereta ini',
  'app.packages.title': 'Pakej Lawatan',
  'app.packages.subtitle': 'Perjalanan siap sedia bersama pemandu pelancong tempatan.',
  'app.packages.itinerary': 'Jadual perjalanan',
  'app.packages.from': 'Dari',
  'app.packages.enquire': 'Tanya tentang lawatan ini',
  'app.fleet.note': 'Kadar hanyalah panduan. Insurans termasuk; minyak dan tol dikenakan berasingan.',
  'app.enquiry.note': 'Kami membalas dalam satu hari bekerja.',
} satisfies Record<TranslationKey, string> & TranslationDict
