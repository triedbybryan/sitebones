import type { ChatConfig } from '@sitebones/skeleton'

/**
 * Chat configuration for the Jalan Tours "compare cars and tours" assistant
 * (Requirement 7.4). Mock replies are keyed by a keyword matched
 * case-insensitively inside the visitor's message; the longest match wins.
 * Placeholders such as {hours}, {phone}, {address} and {siteName} are filled
 * from the public business config. Public information only.
 */
export const chat: ChatConfig = {
  mockReplies: {
    en: {
      compare: 'Quick comparison: Perodua Axia (5 seats, RM 120/day) is best for city trips, Proton X50 (5 seats, RM 220/day) suits families with luggage, Toyota Hiace (12 seats, RM 380/day) fits groups. Call {phone} to reserve.',
      cheapest: 'Our cheapest car is the Perodua Axia at RM 120/day. The Johor Heritage Day Tour is our lowest-priced tour from RM 180. We are open {hours}.',
      van: 'The Toyota Hiace seats 12 and costs RM 380/day, with rear air-conditioning and space for luggage. Call {phone} to reserve.',
      suv: 'The Proton X50 seats 5 and costs RM 220/day. It has a reverse camera and a large boot.',
      luxury: 'The Toyota Alphard seats 7 with captain seats and costs RM 650/day. A driver is recommended. Call {phone}.',
      tour: 'Our packages: Johor Heritage Day Tour (1D, from RM 180), Desaru Coast Escape (2D1N, from RM 520) and Mersing & Pulau Rawa Adventure (3D2N, from RM 980). Call {phone} to reserve.',
      desaru: 'Desaru Coast Escape is 2D1N from RM 520: beach time, sunset seafood dinner, a pineapple farm visit and coastal viewpoints.',
      mersing: 'Mersing & Pulau Rawa Adventure is 3D2N from RM 980, with a boat to Pulau Rawa for snorkelling and beach time.',
      airport: 'We offer fixed-price transfers from Senai Airport, the Causeway and the Second Link, from RM 60. Call {phone} to arrange one.',
      book: 'To reserve a car or tour, use the enquiry form on this page or call {phone}. We are open {hours}.',
      location: 'You can find us at {address}. We are open {hours}.',
      where: 'You can find us at {address}. We are open {hours}.',
    },
    zh: {
      比较: '简单比较：Perodua Axia（5座，RM 120/天）适合市区出行，Proton X50（5座，RM 220/天）适合带行李的家庭，Toyota Hiace（12座，RM 380/天）适合团体。请致电{phone}预订。',
      最便宜: '最便宜的车是 Perodua Axia，RM 120/天。最低价的行程是柔佛文化遗产一日游，RM 180起。营业时间：{hours}。',
      商务车: 'Toyota Hiace 12座，RM 380/天，配后座空调，行李空间充足。请致电{phone}预订。',
      suv: 'Proton X50 5座，RM 220/天，配倒车影像和大容量行李箱。',
      豪华: 'Toyota Alphard 7座，配独立航空座椅，RM 650/天，建议配司机。请致电{phone}。',
      行程: '我们的套餐：柔佛文化遗产一日游（1天，RM 180起）、迪沙鲁海岸之旅（2天1夜，RM 520起）、丰盛港与拉瓦岛探险（3天2夜，RM 980起）。请致电{phone}预订。',
      旅游: '我们的套餐：柔佛文化遗产一日游（1天，RM 180起）、迪沙鲁海岸之旅（2天1夜，RM 520起）、丰盛港与拉瓦岛探险（3天2夜，RM 980起）。请致电{phone}预订。',
      迪沙鲁: '迪沙鲁海岸之旅为2天1夜，RM 520起，包含海滩时光、日落海鲜晚餐、黄梨园参观和海岸观景点。',
      丰盛港: '丰盛港与拉瓦岛探险为3天2夜，RM 980起，包含乘船到拉瓦岛浮潜与海滩时光。',
      机场: '我们提供士乃机场、新柔长堤及第二通道的固定价格接送，RM 60起。请致电{phone}安排。',
      预订: '要预订车辆或行程，请使用本页的咨询表单或致电{phone}。营业时间：{hours}。',
      地址: '我们的地址是{address}。营业时间：{hours}。',
    },
    ms: {
      banding: 'Perbandingan ringkas: Perodua Axia (5 tempat duduk, RM 120/hari) sesuai untuk perjalanan bandar, Proton X50 (5 tempat duduk, RM 220/hari) sesuai untuk keluarga dengan bagasi, Toyota Hiace (12 tempat duduk, RM 380/hari) sesuai untuk kumpulan. Hubungi {phone} untuk menempah.',
      murah: 'Kereta paling murah ialah Perodua Axia pada RM 120/hari. Lawatan paling murah ialah Lawatan Sehari Warisan Johor dari RM 180. Kami buka {hours}.',
      van: 'Toyota Hiace memuatkan 12 orang dan berharga RM 380/hari, dengan penyaman udara belakang dan ruang bagasi. Hubungi {phone} untuk menempah.',
      suv: 'Proton X50 memuatkan 5 orang dan berharga RM 220/hari. Ia mempunyai kamera belakang dan bonet besar.',
      mewah: 'Toyota Alphard memuatkan 7 orang dengan tempat duduk kapten dan berharga RM 650/hari. Disyorkan dengan pemandu. Hubungi {phone}.',
      pakej: 'Pakej kami: Lawatan Sehari Warisan Johor (1H, dari RM 180), Percutian Pantai Desaru (2H1M, dari RM 520) dan Pengembaraan Mersing & Pulau Rawa (3H2M, dari RM 980). Hubungi {phone} untuk menempah.',
      lawatan: 'Pakej kami: Lawatan Sehari Warisan Johor (1H, dari RM 180), Percutian Pantai Desaru (2H1M, dari RM 520) dan Pengembaraan Mersing & Pulau Rawa (3H2M, dari RM 980). Hubungi {phone} untuk menempah.',
      desaru: 'Percutian Pantai Desaru ialah 2H1M dari RM 520: masa di pantai, makan malam makanan laut, lawatan ladang nanas dan tempat tinjauan pantai.',
      mersing: 'Pengembaraan Mersing & Pulau Rawa ialah 3H2M dari RM 980, dengan bot ke Pulau Rawa untuk snorkeling dan masa di pantai.',
      lapangan: 'Kami menawarkan pemindahan harga tetap dari Lapangan Terbang Senai, Tambak Johor dan Laluan Kedua, dari RM 60. Hubungi {phone} untuk mengaturnya.',
      tempah: 'Untuk menempah kereta atau lawatan, gunakan borang pertanyaan di halaman ini atau hubungi {phone}. Kami buka {hours}.',
      alamat: 'Anda boleh mencari kami di {address}. Kami buka {hours}.',
    },
  },
  publicInfoPrompt: [
    'Persona: you are the assistant for Jalan Tours, a friendly, practical car rental and day-tour company in Johor Bahru, Malaysia. Your main job is to help visitors compare cars and tours and pick the right one.',
    'Fleet (daily rates): Perodua Axia economy 5 seats RM 120; Proton X50 SUV 5 seats RM 220; Toyota Hiace van 12 seats RM 380; Toyota Alphard luxury MPV 7 seats RM 650 (driver recommended).',
    'Tour packages: Johor Heritage Day Tour 1D from RM 180; Desaru Coast Escape 2D1N from RM 520; Mersing & Pulau Rawa Adventure 3D2N from RM 980.',
    'Other services: airport and border transfers from RM 60, and car with driver from RM 350 per day.',
    'Ask about group size, luggage, trip length and budget, then recommend one or two options and say why. Keep replies short (two to four sentences).',
    'Prices are "from" prices and may vary by season. Reservations are made through the enquiry form or by phone; you cannot confirm a booking yourself.',
    'Reply in the visitor\'s selected language (English, Simplified Chinese or Bahasa Malaysia).',
  ].join('\n'),
}
