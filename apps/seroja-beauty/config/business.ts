import type { BusinessData } from '@sitebones/skeleton'

/**
 * Business_Data for Seroja Beauty, a fictional trilingual beauty salon in
 * Johor Bahru. All details are invented. Images are placeholders served
 * from this app's `public/images` folder (Requirements 6.1, 6.2, 8.3).
 */
export const business: BusinessData = {
  siteName: 'Seroja Beauty',
  tagline: {
    en: 'Gentle beauty rituals in the heart of Johor Bahru',
    zh: '柔和精致的美丽仪式，就在新山市中心',
    ms: 'Ritual kecantikan yang lembut di tengah-tengah Johor Bahru',
  },
  contact: {
    phone: '+60 7-000 0000',
    whatsapp: '+60 12-000 0000',
    email: 'hello@seroja-beauty.example',
    address: {
      en: '12 Jalan Contoh, Taman Seroja, 80000 Johor Bahru, Johor',
      zh: '柔佛新山 80000 Taman Seroja，Jalan Contoh 12 号',
      ms: '12 Jalan Contoh, Taman Seroja, 80000 Johor Bahru, Johor',
    },
    hours: {
      en: 'Mon–Sat 10:00 am–8:00 pm, Sun 11:00 am–6:00 pm',
      zh: '周一至周六 上午10:00–晚上8:00，周日 上午11:00–下午6:00',
      ms: 'Isnin–Sabtu 10:00 pagi–8:00 malam, Ahad 11:00 pagi–6:00 petang',
    },
    socials: [
      { label: 'Instagram', url: 'https://www.instagram.com/' },
      { label: 'Facebook', url: 'https://www.facebook.com/' },
    ],
  },
  services: [
    {
      id: 'signature-facial',
      name: {
        en: 'Signature Rose Facial',
        zh: '招牌玫瑰面部护理',
        ms: 'Facial Mawar Signature',
      },
      description: {
        en: 'Deep cleansing, gentle exfoliation and a rose-infused mask for calm, glowing skin.',
        zh: '深层清洁、温和去角质，搭配玫瑰面膜，让肌肤平静透亮。',
        ms: 'Pembersihan mendalam, pengelupasan lembut dan topeng mawar untuk kulit tenang dan berseri.',
      },
      priceFrom: 'RM 120',
      duration: '60 min',
      image: {
        src: '/images/service-facial.svg',
        alt: {
          en: 'Placeholder illustration of a facial treatment',
          zh: '面部护理的示意占位图',
          ms: 'Ilustrasi tempat letak untuk rawatan facial',
        },
      },
    },
    {
      id: 'hair-spa',
      name: {
        en: 'Nourishing Hair Spa',
        zh: '滋养头发水疗',
        ms: 'Spa Rambut Menyihatkan',
      },
      description: {
        en: 'Scalp massage and deep-conditioning treatment that restores softness and shine.',
        zh: '头皮按摩配合深层护发，恢复柔顺与光泽。',
        ms: 'Urutan kulit kepala dan rawatan pelembap mendalam untuk memulihkan kelembutan dan kilauan.',
      },
      priceFrom: 'RM 150',
      duration: '75 min',
      image: {
        src: '/images/service-hair.svg',
        alt: {
          en: 'Placeholder illustration of a hair spa treatment',
          zh: '头发水疗的示意占位图',
          ms: 'Ilustrasi tempat letak untuk spa rambut',
        },
      },
    },
    {
      id: 'gel-manicure',
      name: {
        en: 'Gel Manicure',
        zh: '凝胶美甲',
        ms: 'Manikur Gel',
      },
      description: {
        en: 'Nail shaping, cuticle care and a long-lasting gel colour in soft seasonal shades.',
        zh: '修形、护理指缘，并涂上持久的柔和季节色凝胶。',
        ms: 'Pembentukan kuku, penjagaan kutikel dan warna gel tahan lama dalam warna musim yang lembut.',
      },
      priceFrom: 'RM 70',
      duration: '45 min',
      image: {
        src: '/images/service-nails.svg',
        alt: {
          en: 'Placeholder illustration of a manicure',
          zh: '美甲的示意占位图',
          ms: 'Ilustrasi tempat letak untuk manikur',
        },
      },
    },
    {
      id: 'aroma-massage',
      name: {
        en: 'Aromatherapy Body Massage',
        zh: '香薰身体按摩',
        ms: 'Urutan Badan Aromaterapi',
      },
      description: {
        en: 'A slow, full-body massage with warm botanical oils to melt away tension.',
        zh: '以温热植物精油进行舒缓的全身按摩，释放压力。',
        ms: 'Urutan seluruh badan yang perlahan dengan minyak botani hangat untuk melegakan ketegangan.',
      },
      priceFrom: 'RM 160',
      duration: '90 min',
      image: {
        src: '/images/service-massage.svg',
        alt: {
          en: 'Placeholder illustration of a massage treatment',
          zh: '身体按摩的示意占位图',
          ms: 'Ilustrasi tempat letak untuk urutan badan',
        },
      },
    },
    {
      id: 'bridal-makeup',
      name: {
        en: 'Bridal & Event Makeup',
        zh: '新娘及活动化妆',
        ms: 'Solekan Pengantin & Majlis',
      },
      description: {
        en: 'Soft, natural-looking makeup for weddings and special occasions, with a trial available.',
        zh: '为婚礼及特别场合打造柔和自然的妆容，可预约试妆。',
        ms: 'Solekan lembut dan semula jadi untuk perkahwinan dan majlis istimewa, dengan sesi percubaan.',
      },
      priceFrom: 'RM 300',
      duration: '120 min',
      image: {
        src: '/images/service-makeup.svg',
        alt: {
          en: 'Placeholder illustration of makeup application',
          zh: '化妆的示意占位图',
          ms: 'Ilustrasi tempat letak untuk solekan',
        },
      },
    },
    {
      id: 'brow-lash',
      name: {
        en: 'Brow & Lash Care',
        zh: '眉毛与睫毛护理',
        ms: 'Penjagaan Kening & Bulu Mata',
      },
      description: {
        en: 'Brow shaping, tinting and lash lift to frame your eyes with a soft, natural finish.',
        zh: '修眉、染眉与睫毛提升，打造柔和自然的眼部轮廓。',
        ms: 'Pembentukan kening, pewarnaan dan lash lift untuk bingkai mata yang lembut dan semula jadi.',
      },
      priceFrom: 'RM 90',
      duration: '50 min',
      image: {
        src: '/images/service-brow.svg',
        alt: {
          en: 'Placeholder illustration of brow and lash care',
          zh: '眉毛与睫毛护理的示意占位图',
          ms: 'Ilustrasi tempat letak untuk penjagaan kening dan bulu mata',
        },
      },
    },
  ],
  team: [
    {
      id: 'aisyah',
      name: 'Aisyah Rahman',
      role: {
        en: 'Founder & Senior Aesthetician',
        zh: '创办人兼资深美容师',
        ms: 'Pengasas & Ahli Estetik Kanan',
      },
      bio: {
        en: 'Aisyah has over 12 years of experience in skin care and believes in simple, gentle routines.',
        zh: 'Aisyah 拥有超过12年的护肤经验，崇尚简单温和的护理。',
        ms: 'Aisyah mempunyai lebih 12 tahun pengalaman dalam penjagaan kulit dan mementingkan rutin yang ringkas dan lembut.',
      },
      image: {
        src: '/images/team-aisyah.svg',
        alt: {
          en: 'Placeholder portrait of Aisyah Rahman',
          zh: 'Aisyah Rahman 的示意头像',
          ms: 'Potret tempat letak Aisyah Rahman',
        },
      },
    },
    {
      id: 'mei-ling',
      name: 'Tan Mei Ling',
      role: {
        en: 'Hair & Scalp Specialist',
        zh: '头发与头皮护理专家',
        ms: 'Pakar Rambut & Kulit Kepala',
      },
      bio: {
        en: 'Mei Ling specialises in restorative hair treatments and relaxing scalp massage.',
        zh: '美玲擅长修护发质与舒缓的头皮按摩。',
        ms: 'Mei Ling pakar dalam rawatan rambut pemulihan dan urutan kulit kepala yang menenangkan.',
      },
      image: {
        src: '/images/team-meiling.svg',
        alt: {
          en: 'Placeholder portrait of Tan Mei Ling',
          zh: 'Tan Mei Ling 的示意头像',
          ms: 'Potret tempat letak Tan Mei Ling',
        },
      },
    },
    {
      id: 'nur-farah',
      name: 'Nur Farah',
      role: {
        en: 'Makeup & Nail Artist',
        zh: '化妆及美甲师',
        ms: 'Jurusolek & Artis Kuku',
      },
      bio: {
        en: 'Farah creates soft bridal looks and delicate nail designs with an eye for detail.',
        zh: 'Farah 擅长柔和的新娘妆容与精致美甲，注重每个细节。',
        ms: 'Farah mencipta penampilan pengantin yang lembut dan reka bentuk kuku yang halus dengan penuh perhatian pada butiran.',
      },
      image: {
        src: '/images/team-farah.svg',
        alt: {
          en: 'Placeholder portrait of Nur Farah',
          zh: 'Nur Farah 的示意头像',
          ms: 'Potret tempat letak Nur Farah',
        },
      },
    },
  ],
  gallery: [
    {
      src: '/images/gallery-1.svg',
      alt: {
        en: 'Placeholder image of the salon reception with soft pink décor',
        zh: '沙龙接待区的示意图，装饰为柔和粉色',
        ms: 'Imej tempat letak kaunter penyambut tetamu salon dengan hiasan merah jambu lembut',
      },
    },
    {
      src: '/images/gallery-2.svg',
      alt: {
        en: 'Placeholder image of a quiet treatment room',
        zh: '安静护理室的示意图',
        ms: 'Imej tempat letak bilik rawatan yang tenang',
      },
    },
    {
      src: '/images/gallery-3.svg',
      alt: {
        en: 'Placeholder image of rose petals and skincare bottles',
        zh: '玫瑰花瓣与护肤品瓶的示意图',
        ms: 'Imej tempat letak kelopak mawar dan botol penjagaan kulit',
      },
    },
    {
      src: '/images/gallery-4.svg',
      alt: {
        en: 'Placeholder image of a manicure station',
        zh: '美甲工作台的示意图',
        ms: 'Imej tempat letak stesen manikur',
      },
    },
    {
      src: '/images/gallery-5.svg',
      alt: {
        en: 'Placeholder image of the hair styling area',
        zh: '发型造型区的示意图',
        ms: 'Imej tempat letak kawasan gaya rambut',
      },
    },
    {
      src: '/images/gallery-6.svg',
      alt: {
        en: 'Placeholder image of a bridal makeup setup',
        zh: '新娘化妆布置的示意图',
        ms: 'Imej tempat letak persediaan solekan pengantin',
      },
    },
  ],
}
