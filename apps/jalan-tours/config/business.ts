import type { BusinessData, ImageRef } from '@sitebones/skeleton'

/**
 * Business_Data for Jalan Tours, a fictional car rental and day-tour
 * company in Johor Bahru. All details are invented. Images are placeholders
 * served from this app's `public/images` folder (Requirements 7.1, 7.2, 8.3).
 */

/** Builds an ImageRef with trilingual alt text. */
function img(src: string, en: string, zh: string, ms: string): ImageRef {
  return { src, alt: { en, zh, ms } }
}

export const business: BusinessData = {
  siteName: 'Jalan Tours',
  tagline: {
    en: 'Rent a car. Take the road. Explore Johor.',
    zh: '租辆车，上路吧，探索柔佛。',
    ms: 'Sewa kereta. Mula perjalanan. Teroka Johor.',
  },
  contact: {
    phone: '+60 7-000 1111',
    whatsapp: '+60 12-000 1111',
    email: 'hello@jalan-tours.example',
    address: {
      en: '88 Jalan Contoh, Taman Pelancong, 80100 Johor Bahru, Johor',
      zh: '柔佛新山 80100 Taman Pelancong，Jalan Contoh 88 号',
      ms: '88 Jalan Contoh, Taman Pelancong, 80100 Johor Bahru, Johor',
    },
    hours: {
      en: 'Daily 7:00 am–9:00 pm',
      zh: '每天 上午7:00–晚上9:00',
      ms: 'Setiap hari 7:00 pagi–9:00 malam',
    },
    socials: [
      { label: 'Instagram', url: 'https://www.instagram.com/' },
      { label: 'Facebook', url: 'https://www.facebook.com/' },
    ],
  },
  services: [
    {
      id: 'car-rental',
      name: { en: 'Self-Drive Car Rental', zh: '自驾租车', ms: 'Sewa Kereta Pandu Sendiri' },
      description: {
        en: 'Daily and weekly rentals from economy cars to 12-seater vans, with insurance included.',
        zh: '提供日租与周租，从经济型轿车到12座商务车，均含保险。',
        ms: 'Sewaan harian dan mingguan, daripada kereta ekonomi hingga van 12 tempat duduk, termasuk insurans.',
      },
      priceFrom: 'RM 120/day',
      image: img(
        '/images/service-rental.svg',
        'Placeholder illustration for car rental',
        '租车服务的示意占位图',
        'Ilustrasi tempat letak untuk sewa kereta',
      ),
    },
    {
      id: 'day-tours',
      name: { en: 'Guided Day Tours', zh: '导游一日游', ms: 'Lawatan Sehari Berpandu' },
      description: {
        en: 'Small-group and private tours around Johor with a local driver-guide.',
        zh: '由本地司机兼导游带领的小团及私人游，畅游柔佛。',
        ms: 'Lawatan kumpulan kecil dan persendirian sekitar Johor bersama pemandu pelancong tempatan.',
      },
      priceFrom: 'RM 180',
      duration: '1 day',
      image: img(
        '/images/service-tours.svg',
        'Placeholder illustration for guided day tours',
        '导游一日游的示意占位图',
        'Ilustrasi tempat letak untuk lawatan sehari berpandu',
      ),
    },
    {
      id: 'airport-transfer',
      name: { en: 'Airport & Border Transfers', zh: '机场与关口接送', ms: 'Pemindahan Lapangan Terbang & Sempadan' },
      description: {
        en: 'Fixed-price pickups from Senai Airport, the Causeway and the Second Link.',
        zh: '提供士乃机场、新柔长堤及第二通道的固定价格接送。',
        ms: 'Ambil dan hantar harga tetap dari Lapangan Terbang Senai, Tambak Johor dan Laluan Kedua.',
      },
      priceFrom: 'RM 60',
      image: img(
        '/images/service-transfer.svg',
        'Placeholder illustration for airport transfers',
        '机场接送的示意占位图',
        'Ilustrasi tempat letak untuk pemindahan lapangan terbang',
      ),
    },
    {
      id: 'chauffeur',
      name: { en: 'Car with Driver', zh: '包车连司机', ms: 'Kereta dengan Pemandu' },
      description: {
        en: 'Hire a car and an experienced local driver by the day for meetings, shopping or family trips.',
        zh: '按天包车并配经验丰富的本地司机，适合会议、购物或家庭出游。',
        ms: 'Sewa kereta dan pemandu tempatan berpengalaman secara harian untuk mesyuarat, membeli-belah atau percutian keluarga.',
      },
      priceFrom: 'RM 350/day',
      image: img(
        '/images/service-chauffeur.svg',
        'Placeholder illustration for car with driver',
        '包车连司机的示意占位图',
        'Ilustrasi tempat letak untuk kereta dengan pemandu',
      ),
    },
  ],
  fleet: [
    {
      id: 'axia',
      model: 'Perodua Axia',
      category: 'economy',
      seats: 5,
      dailyRate: 'RM 120/day',
      features: {
        en: ['Automatic', 'Air-conditioning', 'Fuel-efficient city car'],
        zh: ['自动挡', '空调', '省油的城市小车'],
        ms: ['Automatik', 'Penyaman udara', 'Kereta bandar jimat minyak'],
      },
      image: img(
        '/images/fleet-economy.svg',
        'Placeholder image of an economy car',
        '经济型轿车的示意图',
        'Imej tempat letak kereta ekonomi',
      ),
    },
    {
      id: 'x50',
      model: 'Proton X50',
      category: 'suv',
      seats: 5,
      dailyRate: 'RM 220/day',
      features: {
        en: ['Automatic', 'Reverse camera', 'Large boot for luggage'],
        zh: ['自动挡', '倒车影像', '大容量行李箱'],
        ms: ['Automatik', 'Kamera belakang', 'Bonet besar untuk bagasi'],
      },
      image: img(
        '/images/fleet-suv.svg',
        'Placeholder image of a compact SUV',
        '紧凑型SUV的示意图',
        'Imej tempat letak SUV padat',
      ),
    },
    {
      id: 'hiace',
      model: 'Toyota Hiace',
      category: 'van',
      seats: 12,
      dailyRate: 'RM 380/day',
      features: {
        en: ['12 seats', 'Rear air-conditioning', 'Space for group luggage'],
        zh: ['12个座位', '后座空调', '可放团体行李'],
        ms: ['12 tempat duduk', 'Penyaman udara belakang', 'Ruang untuk bagasi kumpulan'],
      },
      image: img(
        '/images/fleet-van.svg',
        'Placeholder image of a 12-seater van',
        '12座商务车的示意图',
        'Imej tempat letak van 12 tempat duduk',
      ),
    },
    {
      id: 'alphard',
      model: 'Toyota Alphard',
      category: 'luxury',
      seats: 7,
      dailyRate: 'RM 650/day',
      features: {
        en: ['Captain seats', 'Leather interior', 'Driver recommended'],
        zh: ['独立航空座椅', '真皮内饰', '建议配司机'],
        ms: ['Tempat duduk kapten', 'Dalaman kulit', 'Disyorkan dengan pemandu'],
      },
      image: img(
        '/images/fleet-luxury.svg',
        'Placeholder image of a luxury MPV',
        '豪华MPV的示意图',
        'Imej tempat letak MPV mewah',
      ),
    },
  ],
  packages: [
    {
      id: 'heritage-day',
      title: {
        en: 'Johor Heritage Day Tour',
        zh: '柔佛文化遗产一日游',
        ms: 'Lawatan Sehari Warisan Johor',
      },
      duration: '1D',
      priceFrom: 'RM 180',
      itinerary: {
        en: ['Pickup in Johor Bahru at 8:30 am', 'Sultan Abu Bakar Mosque and old town walk', 'Local lunch at a kopitiam', 'Hawker street food stop before drop-off'],
        zh: ['上午8:30新山接载', '苏丹阿布峇卡清真寺与老城区漫步', '咖啡店本地午餐', '送回前品尝街头小吃'],
        ms: ['Ambil di Johor Bahru pada 8:30 pagi', 'Masjid Sultan Abu Bakar dan jalan-jalan bandar lama', 'Makan tengah hari di kopitiam', 'Singgah makanan jalanan sebelum dihantar pulang'],
      },
      image: img(
        '/images/tour-heritage.svg',
        'Placeholder image for the heritage day tour',
        '文化遗产一日游的示意图',
        'Imej tempat letak untuk lawatan warisan',
      ),
    },
    {
      id: 'desaru-escape',
      title: {
        en: 'Desaru Coast Escape',
        zh: '迪沙鲁海岸之旅',
        ms: 'Percutian Pantai Desaru',
      },
      duration: '2D1N',
      priceFrom: 'RM 520',
      itinerary: {
        en: ['Day 1: Drive to Desaru, beach time and sunset seafood dinner', 'Day 2: Pineapple farm visit and coastal viewpoints', 'Return to Johor Bahru by late afternoon'],
        zh: ['第1天：前往迪沙鲁，海滩时光与日落海鲜晚餐', '第2天：参观黄梨园与海岸观景点', '傍晚前返回新山'],
        ms: ['Hari 1: Pemanduan ke Desaru, masa di pantai dan makan malam makanan laut waktu matahari terbenam', 'Hari 2: Lawatan ladang nanas dan tempat tinjauan pantai', 'Pulang ke Johor Bahru lewat petang'],
      },
      image: img(
        '/images/tour-desaru.svg',
        'Placeholder image for the Desaru coast tour',
        '迪沙鲁海岸之旅的示意图',
        'Imej tempat letak untuk percutian Desaru',
      ),
    },
    {
      id: 'mersing-rawa',
      title: {
        en: 'Mersing & Pulau Rawa Adventure',
        zh: '丰盛港与拉瓦岛探险',
        ms: 'Pengembaraan Mersing & Pulau Rawa',
      },
      duration: '3D2N',
      priceFrom: 'RM 980',
      itinerary: {
        en: ['Day 1: Drive to Mersing, check in and explore the town', 'Day 2: Boat to Pulau Rawa for snorkelling and beach time', 'Day 3: Breakfast by the jetty and return to Johor Bahru'],
        zh: ['第1天：前往丰盛港，入住并游览小镇', '第2天：乘船到拉瓦岛浮潜与享受海滩', '第3天：码头早餐后返回新山'],
        ms: ['Hari 1: Pemanduan ke Mersing, daftar masuk dan meneroka pekan', 'Hari 2: Bot ke Pulau Rawa untuk snorkeling dan masa di pantai', 'Hari 3: Sarapan di jeti dan pulang ke Johor Bahru'],
      },
      image: img(
        '/images/tour-mersing.svg',
        'Placeholder image for the Mersing and Pulau Rawa tour',
        '丰盛港与拉瓦岛之旅的示意图',
        'Imej tempat letak untuk lawatan Mersing dan Pulau Rawa',
      ),
    },
  ],
  gallery: [
    {
      src: '/images/gallery-1.svg',
      alt: {
        en: 'Placeholder image of a row of rental cars in the fleet yard',
        zh: '车场里一排租赁车辆的示意图',
        ms: 'Imej tempat letak barisan kereta sewa di laman armada',
      },
    },
    {
      src: '/images/gallery-2.svg',
      alt: {
        en: 'Placeholder image of a coastal road near Desaru',
        zh: '迪沙鲁附近海岸公路的示意图',
        ms: 'Imej tempat letak jalan pantai berhampiran Desaru',
      },
    },
    {
      src: '/images/gallery-3.svg',
      alt: {
        en: 'Placeholder image of a jungle trail stop',
        zh: '丛林小径休息点的示意图',
        ms: 'Imej tempat letak perhentian laluan hutan',
      },
    },
    {
      src: '/images/gallery-4.svg',
      alt: {
        en: 'Placeholder image of a beach stop on a day tour',
        zh: '一日游海滩停留点的示意图',
        ms: 'Imej tempat letak perhentian pantai semasa lawatan sehari',
      },
    },
    {
      src: '/images/gallery-5.svg',
      alt: {
        en: 'Placeholder image of the rental counter',
        zh: '租车柜台的示意图',
        ms: 'Imej tempat letak kaunter sewaan',
      },
    },
    {
      src: '/images/gallery-6.svg',
      alt: {
        en: 'Placeholder image of a night market food stop',
        zh: '夜市美食停留点的示意图',
        ms: 'Imej tempat letak perhentian makanan pasar malam',
      },
    },
  ],
}
