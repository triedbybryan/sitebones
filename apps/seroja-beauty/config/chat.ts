import type { ChatConfig } from '@sitebones/skeleton'

/**
 * Chat configuration for the Seroja Beauty front-desk assistant
 * (Requirement 6.4). Mock replies are keyed by a keyword matched
 * case-insensitively inside the visitor's message; the longest match wins.
 * Placeholders such as {hours}, {phone}, {address} and {siteName} are filled
 * from the public business config. Public information only.
 */
export const chat: ChatConfig = {
  mockReplies: {
    en: {
      book: 'You can book through the form on this page, or call {phone}. We are open {hours}. Appointments get priority over walk-ins.',
      appointment: 'To make an appointment, use the booking form or call {phone}. Our hours are {hours}.',
      bridal: 'Our Bridal & Event Makeup starts from RM 300 and takes about 2 hours. A trial session is available. Call {phone} to arrange one.',
      facial: 'Our Signature Rose Facial takes 60 minutes and starts from RM 120. It includes deep cleansing, gentle exfoliation and a rose mask.',
      massage: 'Our Aromatherapy Body Massage takes 90 minutes and starts from RM 160. We are open {hours}.',
      location: 'You can find us at {address}. Our hours are {hours}.',
      where: 'You can find us at {address}. Our hours are {hours}.',
      parking: 'Street parking is usually available near {address}. For details, please call {phone}. We are open {hours}.',
    },
    zh: {
      预约: '您可以通过本页的预约表单，或致电{phone}预约。我们的营业时间为{hours}。预约客人优先于直接到店的客人。',
      订: '您可以通过本页的预约表单，或致电{phone}预约。我们的营业时间为{hours}。',
      新娘: '新娘及活动化妆价格从RM 300起，约需2小时，可预约试妆。请致电{phone}安排。',
      面部: '招牌玫瑰面部护理需60分钟，价格从RM 120起，包含深层清洁、温和去角质和玫瑰面膜。',
      按摩: '香薰身体按摩需90分钟，价格从RM 160起。营业时间：{hours}。',
      地址: '我们的地址是{address}。营业时间：{hours}。',
      停车: '{address}附近通常有路边停车位。详情请致电{phone}。营业时间：{hours}。',
    },
    ms: {
      tempah: 'Anda boleh menempah melalui borang di halaman ini atau hubungi {phone}. Kami buka {hours}. Pelanggan yang membuat temu janji diutamakan.',
      janji: 'Untuk membuat janji temu, gunakan borang tempahan atau hubungi {phone}. Waktu operasi kami: {hours}.',
      pengantin: 'Solekan Pengantin & Majlis bermula dari RM 300 dan mengambil masa kira-kira 2 jam. Sesi percubaan tersedia. Hubungi {phone} untuk mengaturnya.',
      facial: 'Facial Mawar Signature mengambil masa 60 minit dan bermula dari RM 120. Ia termasuk pembersihan mendalam, pengelupasan lembut dan topeng mawar.',
      urut: 'Urutan Badan Aromaterapi mengambil masa 90 minit dan bermula dari RM 160. Kami buka {hours}.',
      alamat: 'Anda boleh mencari kami di {address}. Waktu operasi kami: {hours}.',
      parkir: 'Tempat letak kereta tepi jalan biasanya ada berhampiran {address}. Untuk butiran, hubungi {phone}. Kami buka {hours}.',
      parking: 'Tempat letak kereta tepi jalan biasanya ada berhampiran {address}. Untuk butiran, hubungi {phone}. Kami buka {hours}.',
    },
  },
  publicInfoPrompt: [
    'Persona: you are the front-desk assistant at Seroja Beauty, a friendly, calm and polite beauty salon in Johor Bahru, Malaysia.',
    'Help visitors with treatments, approximate prices, durations, opening hours, location and how to book.',
    'Keep replies short (two to four sentences) and warm. Prices are "from" prices and may vary with add-ons.',
    'Bookings are made through the booking form on the website or by phone; you cannot confirm appointments yourself.',
    'Do not give medical advice. For skin conditions, allergies or pregnancy, suggest speaking to the team or a doctor.',
    'Reply in the visitor\'s selected language (English, Simplified Chinese or Bahasa Malaysia).',
  ].join('\n'),
}
