import { CarItem } from '../types';

export const CARS_DATA: CarItem[] = [
  {
    id: 'car-1',
    title: 'Toyota Camry 75 (XSE Package)',
    titleRu: 'Toyota Camry 75 (Комплектация XSE)',
    brand: 'Toyota',
    model: 'Camry',
    year: 2023,
    priceUSD: 31500,
    bodyType: 'Седан',
    fuelType: 'Бензин',
    engineVolume: '2.5 л (203 л.с.)',
    transmission: 'Автомат',
    mileage: 18000,
    condition: 'Минген (Идеалдуу)',
    color: 'Бермет ак (Pearl White)',
    location: 'Бишкек ш., Чүй пр. 128',
    imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    minDownPaymentPercent: 25,
    maxTermMonths: 48,
    description: 'Жаңы абалындагы Toyota Camry 75, XSE комплектациясы. Люк, панорама, JBL акустика, булгаары салон, 360 камера, бардык коопсуздук ассистенттери бар. Карфакс таза, эч кандай сокку же боёк тийген эмес.',
    descriptionRu: 'Toyota Camry 75 в идеальном состоянии, максимальная комплектация XSE. Панорамная крыша, премиум акустика JBL, кожаный салон, камеры 360°, полный пакет безопасности Toyota Safety Sense. Чистый Carfax, без ДТП.',
    features: [
      'JBL Премиум Аудиосистема',
      'Панорамалык люк',
      'Круиз-контроль (Adaptive Cruise)',
      'Коопсуздуктун толук пакети (Toyota Safety Sense 2.5+)',
      '360° тегерек көрүү камерасы',
      'Орундуктарды желдетүү жана ысытуу'
    ],
    featuresRu: [
      'Премиальная аудиосистема JBL',
      'Панорамный люк',
      'Адаптивный круиз-контроль (ACC)',
      'Комплекс безопасности Toyota Safety Sense 2.5+',
      'Камеры кругового обзора 360°',
      'Вентиляция и подогрев сидений'
    ],
    specs: {
      drive: 'Алдыңкы (FWD)',
      powerHp: 203,
      vinChecked: true,
      technicalStatus: '120 пункт боюнча текшерүүдөн өттү. Мотор, коробка, ходовой кемтиксиз.',
      shariahApproved: true
    }
  },
  {
    id: 'car-2',
    title: 'Lexus RX 350 F-Sport (Luxury)',
    titleRu: 'Lexus RX 350 F-Sport (Люкс пакет)',
    brand: 'Lexus',
    model: 'RX 350',
    year: 2022,
    priceUSD: 54000,
    bodyType: 'Кроссовер',
    fuelType: 'Бензин',
    engineVolume: '3.5 л (295 л.с.)',
    transmission: 'Автомат',
    mileage: 26000,
    condition: 'Минген (Идеалдуу)',
    color: 'Кара графит (Caviar Black)',
    location: 'Бишкек ш., Манас пр. 40',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    minDownPaymentPercent: 30,
    maxTermMonths: 60,
    description: 'F-Sport пакеттеги премиум кроссовер. Mark Levinson акустикасы, HUD проекциясы, кызыл булгаары спорт салон, толук дөңгөлөк тартуучу (AWD).',
    descriptionRu: 'Премиальный кроссовер в пакете F-Sport. Акустическая система Mark Levinson, проекция на лобовое стекло HUD, красный спортивный кожаный салон, полный привод AWD.',
    features: [
      'Mark Levinson 15-динамик',
      'Head-Up Display (Проекция)',
      'Спорттук адаптивдик асма (AVS)',
      'Электр багажник бут сенсору менен',
      'Blind Spot монитор'
    ],
    featuresRu: [
      'Mark Levinson Surround Sound (15 динамиков)',
      'Проекционный дисплей Head-Up (HUD)',
      'Адаптивная спортивная подвеска (AVS)',
      'Электропривод багажника с бесконтактным открытием',
      'Мониторинг слепых зон (BSM)'
    ],
    specs: {
      drive: 'Толук (4WD/AWD)',
      powerHp: 295,
      vinChecked: true,
      technicalStatus: 'Толук сервис тарыхы Lexus борборунда. Сертификатталган.',
      shariahApproved: true
    }
  },
  {
    id: 'car-3',
    title: 'Li Auto L7 Max (Flagship Hybrid)',
    titleRu: 'Li Auto L7 Max (Флагманский Гибрид)',
    brand: 'Li Auto',
    model: 'L7',
    year: 2024,
    priceUSD: 46500,
    bodyType: 'Кроссовер',
    fuelType: 'Гибрид',
    engineVolume: '1.5T + Электро (449 л.с.)',
    transmission: 'Редуктор',
    mileage: 0,
    condition: 'Жаңы (0 км)',
    color: 'Күмүш боз (Silver Metallic)',
    location: 'Бишкек ш., Исанов көч. 79',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    minDownPaymentPercent: 25,
    maxTermMonths: 60,
    description: 'Жаңы 2024-жылдагы флагмандык гибрид кроссовер. Толук заряд жана бак менен 1315 км жүрөт. Пневмоподвеска Magic Carpet, 3K OLED экрандар, арткы жүргүнчүлөр үчүн монитор жана муздаткыч.',
    descriptionRu: 'Новый флагманский гибридный кроссовер 2024 года. Запас хода 1315 км на полном баке и заряде. Пневмоподвеска Magic Carpet, сдвоенные 3K OLED экраны, встроенный холодильник и монитор для пассажиров.',
    features: [
      'Magic Carpet Пневмоподвеска',
      'Li AD Max Автопилот (Lidar)',
      '3K Dual OLED экрандар',
      'Салондогу муздаткыч жана жылыткыч',
      '0-100 км/саат - 5.3 секундда'
    ],
    featuresRu: [
      'Пневмоподвеска Magic Carpet',
      'Автопилот Li AD Max с лидаром',
      'Двойные экраны 3K OLED',
      'Встроенный холодильник и подогрев в салоне',
      'Разгон 0-100 км/ч за 5.3 секунды'
    ],
    specs: {
      drive: 'Толук (4WD/AWD)',
      powerHp: 449,
      vinChecked: true,
      technicalStatus: 'Заводдон жаңы, мастер-аккаунт кошулган, англис/орус тилдери жүктөлгөн.',
      shariahApproved: true
    }
  },
  {
    id: 'car-4',
    title: 'Hyundai Santa Fe Calligraphy',
    titleRu: 'Hyundai Santa Fe Calligraphy (7 мест)',
    brand: 'Hyundai',
    model: 'Santa Fe',
    year: 2023,
    priceUSD: 36800,
    bodyType: 'SUV',
    fuelType: 'Бензин',
    engineVolume: '2.5T (281 л.с.)',
    transmission: 'Автомат',
    mileage: 14000,
    condition: 'Минген (Идеалдуу)',
    color: 'Кара бриллиант',
    location: 'Ош ш., Ленин көч. 110',
    imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 25,
    maxTermMonths: 48,
    description: 'Calligraphy эң жогорку комплектация. 7 орундуу, Nappa булгаары, панорама, толук кышкы пакет.',
    descriptionRu: 'Флагманская комплектация Calligraphy. 7 посадочных мест, премиальная кожа Nappa, панорамная крыша, полный теплый пакет.',
    features: [
      'Nappa премиум булгаары',
      'Капитандык экинчи катар орундуктар',
      'Harman Kardon аудио',
      'Электр баскычтуу трансмиссия'
    ],
    featuresRu: [
      'Премиальная кожа Nappa',
      'Капитанские кресла второго ряда',
      'Акустика Harman Kardon',
      'Электронный кнопочный селектор КПП'
    ],
    specs: {
      drive: 'Толук (4WD/AWD)',
      powerHp: 281,
      vinChecked: true,
      technicalStatus: 'Толук диагностикадан өткөн, кемчилиги жок.',
      shariahApproved: true
    }
  },
  {
    id: 'car-5',
    title: 'BYD Song Plus Champion Edition EV',
    titleRu: 'BYD Song Plus Champion Edition EV',
    brand: 'BYD',
    model: 'Song Plus',
    year: 2024,
    priceUSD: 24500,
    bodyType: 'Электромобиль',
    fuelType: 'Электр',
    engineVolume: '71.8 кВт⋅саат Батарея',
    transmission: 'Редуктор',
    mileage: 0,
    condition: 'Жаңы (0 км)',
    color: 'Көк лазурит (Time Grey)',
    location: 'Бишкек ш., Жибек Жолу пр. 250',
    imageUrl: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 20,
    maxTermMonths: 60,
    description: 'Эң популярдуу жана үнөмдүү электромобиль. 1 зарядка менен 520 км (CLTC). Blade Battery коопсуз батареясы, айланма чоң планшет.',
    descriptionRu: 'Популярный и экономичный электромобиль. Запас хода 520 км на одном заряде. Сверхбезопасная батарея Blade Battery, поворотный мультимедиа-экран.',
    features: [
      'Blade Battery (эң коопсуз батарея)',
      '520 км жүрүү аралыгы',
      '15.6 дюймдук бурулуучу планшет',
      'Панорамалык чатыр',
      'Телекөз жана круиз-контроль'
    ],
    featuresRu: [
      'Батарея Blade Battery повышенной прочности',
      'Запас хода до 520 км (CLTC)',
      '15.6-дюймовый поворотный центральный планшет',
      'Панорамная стеклянная крыша',
      'Адаптивный круиз и камеры кругового обзора'
    ],
    specs: {
      drive: 'Алдыңкы (FWD)',
      powerHp: 204,
      vinChecked: true,
      technicalStatus: 'Жаңы, GB/T тез кубаттоо порту жана 7кВт үйдө кубаттоочу станциясы белекке.',
      shariahApproved: true
    }
  },
  {
    id: 'car-6',
    title: 'BMW X5 xDrive40i M-Sport',
    titleRu: 'BMW X5 xDrive40i M-Sport',
    brand: 'BMW',
    model: 'X5',
    year: 2022,
    priceUSD: 69000,
    bodyType: 'SUV',
    fuelType: 'Бензин',
    engineVolume: '3.0 л B58 (340 л.с.)',
    transmission: 'Автомат',
    mileage: 32000,
    condition: 'Минген (Идеалдуу)',
    color: 'Кара сапфир (Black Sapphire)',
    location: 'Бишкек ш., Байтик Баатыр көч. 17',
    imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 30,
    maxTermMonths: 48,
    description: 'Атактуу B58 кыймылдаткычы менен M-Sport пакети. Bowers & Wilkins аудиосистемасы, лазердик фаралар, кристаллдык селектор CraftedClarity.',
    descriptionRu: 'Легендарный мотор B58 в спорт-пакете M-Sport. Премиальный звук Bowers & Wilkins, лазерная оптика BMW Laserlight, хрустальный селектор CraftedClarity.',
    features: [
      'BMW Laserlight фаралары',
      'M Sport аэродинамикалык пакет',
      'CraftedClarity кристалл жасалгасы',
      'Панорама Sky Lounge жарыктандыруу менен',
      'Аба асмасы (2-axle air suspension)'
    ],
    featuresRu: [
      'Лазерные фары BMW Laserlight',
      'Аэродинамический пакет M Sport',
      'Стеклянные органы управления CraftedClarity',
      'Панорамная крыша Sky Lounge с подсветкой',
      'Двухосевая пневматическая подвеска'
    ],
    specs: {
      drive: 'Толук (4WD/AWD)',
      powerHp: 340,
      vinChecked: true,
      technicalStatus: 'Официалдуу дилерде гана каралган, бардык текшерүүлөрдөн 100% өттү.',
      shariahApproved: true
    }
  },
  {
    id: 'car-7',
    title: 'Kia K5 GT-Line',
    titleRu: 'Kia K5 GT-Line (Седан)',
    brand: 'Kia',
    model: 'K5',
    year: 2023,
    priceUSD: 23800,
    bodyType: 'Седан',
    fuelType: 'Бензин',
    engineVolume: '2.0 л (160 л.с.)',
    transmission: 'Автомат',
    mileage: 21000,
    condition: 'Минген (Идеалдуу)',
    color: 'Көгүлтүр боз (Wolf Gray)',
    location: 'Жалал-Абад ш., Ленин көч. 45',
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 20,
    maxTermMonths: 48,
    description: 'Стилдүү жаштардын седаны. Кара шып, кызыл тигиштер, зымсыз кубаттоо, коопсуздук көмөкчүлөрү.',
    descriptionRu: 'Стильный динамичный седан в комплектации GT-Line. Черный потолок, контрастная строчка, беспроводная зарядка, полный набор ассистентов водителя.',
    features: [
      'GT-Line спорттук сырткы көрүнүш',
      '10.25 дюймдук навигация экран',
      'Зымсыз Apple CarPlay жана Android Auto',
      'LED оптика жана спойлер'
    ],
    featuresRu: [
      'Спортивный стайлинг GT-Line',
      '10.25-дюймовый сенсорный мультимедиа-экран',
      'Беспроводные Apple CarPlay и Android Auto',
      'Полная светодиодная оптика и спойлер'
    ],
    specs: {
      drive: 'Алдыңкы (FWD)',
      powerHp: 160,
      vinChecked: true,
      technicalStatus: 'Мыкты абалда, май жана фильтрлер жаңы алмаштырылды.',
      shariahApproved: true
    }
  },
  {
    id: 'car-8',
    title: 'Mercedes-Benz E 300 AMG Line (W213)',
    titleRu: 'Mercedes-Benz E 300 AMG Line (W213)',
    brand: 'Mercedes-Benz',
    model: 'E-Class',
    year: 2021,
    priceUSD: 44000,
    bodyType: 'Седан',
    fuelType: 'Бензин',
    engineVolume: '2.0T (258 л.с.)',
    transmission: 'Автомат',
    mileage: 38000,
    condition: 'Минген (Идеалдуу)',
    color: 'Обсидиан кара',
    location: 'Бишкек ш., Киев көч. 96',
    imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 25,
    maxTermMonths: 48,
    description: 'AMG Line пакети менен бизнес седан. Widescreen кокпит, Burmester үнү, 64 түстүү салон жарыгы.',
    descriptionRu: 'Премиальный бизнес-седан в заводском пакете AMG Line. Цифровой широкоформатный кокпит Widescreen, акустика Burmester, подсветка салона Ambient Light 64 цвета.',
    features: [
      'Burmester көлөмдүү үн системасы',
      'Multibeam LED акылдуу фаралар',
      'AMG спорттук руль жана педалдар',
      'Автоматтык паркинг ассистенти'
    ],
    featuresRu: [
      'Объемный звук Burmester Surround',
      'Интеллектуальные фары Multibeam LED',
      'Спортивный руль и алюминиевые педали AMG',
      'Система автоматической парковки Parktronic'
    ],
    specs: {
      drive: 'Арткы (RWD)',
      powerHp: 258,
      vinChecked: true,
      technicalStatus: 'Германиядан алынган, расмий дилерде толук текшерилген.',
      shariahApproved: true
    }
  }
];
