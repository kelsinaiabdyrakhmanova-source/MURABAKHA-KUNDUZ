import { PropertyItem } from '../types';

export const PROPERTIES_DATA: PropertyItem[] = [
  {
    id: 'prop-1',
    title: '«Империал» Премиум турак жай комплексинде 3 бөлмөлүү батир',
    titleRu: '3-комнатная квартира в ЖК Премиум-класса «Империал»',
    type: 'Батир (Квартира)',
    typeRu: 'Квартира',
    rooms: 3,
    areaSqM: 112,
    floor: 7,
    totalFloors: 14,
    priceUSD: 135000,
    locationCity: 'Бишкек',
    locationCityRu: 'Бишкек',
    district: 'Түштүк магистраль (Асанбай)',
    districtRu: 'Южная магистраль (Асанбай)',
    address: 'Аалы Токомбаев көч. 21/3',
    addressRu: 'ул. Аалы Токомбаева 21/3',
    stateOfRepair: 'Премиум дизайн',
    stateOfRepairRu: 'Премиум дизайн',
    developer: '«Ихлас» курулуш компаниясы',
    yearBuilt: 2023,
    documents: ['Кызыл китеп', 'Техпаспорт', 'Мамкаттоодо каттоодо'],
    documentsRu: ['Красная книга', 'Техпаспорт', 'Госрегистр'],
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    minDownPaymentPercent: 20,
    maxTermMonths: 120, // 10 years
    description: 'Түштүк магистралда жайгашкан толук дизайнердик ремонттон өткөн, Италия эмеректери жана Bosch техникасы менен жабдылган люкс 3 бөлмөлүү батир. Терезелер тоо тарапка жана паркка карайт. Жер астындагы автотоктотмосу бар.',
    descriptionRu: 'Элитная 3-комнатная квартира с авторским дизайнерским ремонтом на Южной магистрали. Итальянская мебель, техника Bosch, панорамный вид на горы и парк. Подземный паркинг включен.',
    features: [
      'Тоолорго панорамалык көрүнүш',
      'Жер астындагы жеке паркинг орундугу',
      '24/7 консьерж жана коопсуздук кызматы',
      'Жабык жашыл сейил бак короосу',
      'Смарт-үй (Smart Home) системасы'
    ],
    featuresRu: [
      'Панорамный вид на горы',
      'Личное машиноместо в подземном паркинге',
      'Круглосуточный консьерж и охрана 24/7',
      'Закрытый благоустроенный зеленый двор',
      'Система «Умный дом»'
    ],
    installmentOptions: {
      availableWithoutBank: true,
      fixedMarkupAnnualPercent: 9.0
    }
  },
  {
    id: 'prop-2',
    title: '«Ала-Тоо Резиденс» 2 бөлмөлүү батир (Жаңы бүткөн)',
    titleRu: '2-комнатная квартира в ЖК «Ала-Тоо Резиденс»',
    type: 'Батир (Квартира)',
    typeRu: 'Квартира',
    rooms: 2,
    areaSqM: 68,
    floor: 5,
    totalFloors: 12,
    priceUSD: 78000,
    locationCity: 'Бишкек',
    locationCityRu: 'Бишкек',
    district: 'Орто-Сай базарына жакын',
    districtRu: 'Рядом с Орто-Сайским рынком',
    address: 'Жукеев-Пудовкин көч. 138',
    addressRu: 'ул. Жукеева-Пудовкина 138',
    stateOfRepair: 'Жаңы ремонт',
    stateOfRepairRu: 'Новый ремонт',
    developer: '«Авангард Стиль»',
    yearBuilt: 2024,
    documents: ['Техпаспорт', 'Кызыл китеп'],
    documentsRu: ['Техпаспорт', 'Красная книга'],
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    minDownPaymentPercent: 20,
    maxTermMonths: 84, // 7 years
    description: 'Ыңгайлуу райондогу 2 бөлмөлүү батир. Жылытуу борборлоштурулган газ, сапаттуу терезелер, жылуу пол. Эч ким жашай элек, дароо көчүп кирүүгө даяр.',
    descriptionRu: 'Светлая 2-комнатная квартира в престижном районе. Центральные коммуникации, теплые полы, качественные стеклопакеты. Никто не проживал, готова к заселению.',
    features: [
      'Борбордук коммуникациялар (Газ, Суу, Жылуулук)',
      'Мектеп жана бала бакча 200 метр аралыкта',
      'Финляндиялык KONE лифттери',
      'Чоң балкон'
    ],
    featuresRu: [
      'Все центральные коммуникации',
      'Школа и детский сад в 200 метрах',
      'Бесшумные скоростные лифты KONE (Финляндия)',
      'Просторная лоджия'
    ],
    installmentOptions: {
      availableWithoutBank: true,
      fixedMarkupAnnualPercent: 9.5
    }
  },
  {
    id: 'prop-3',
    title: '«Ордо VIP» Элиталык 2 кабаттуу Коттедж (Орто-Сай)',
    titleRu: 'Элитный 2-этажный Коттедж в городке «Ордо VIP»',
    type: 'Үй / Коттедж',
    typeRu: 'Дом / Коттедж',
    rooms: 5,
    areaSqM: 260,
    priceUSD: 240000,
    locationCity: 'Бишкек',
    locationCityRu: 'Бишкек',
    district: 'Орто-Сай айылы (VIP шаарча)',
    districtRu: 'с. Орто-Сай (VIP городок)',
    address: 'Рысмендиев көч. 12',
    addressRu: 'ул. Рысмендиева 12',
    stateOfRepair: 'Премиум дизайн',
    stateOfRepairRu: 'Премиум дизайн',
    yearBuilt: 2023,
    documents: ['Кызыл китеп (6 сотых)', 'Техпаспорт', 'Архитектуралык долбоор'],
    documentsRu: ['Красная книга (6 соток)', 'Техпаспорт', 'Архитектурный проект'],
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    minDownPaymentPercent: 25,
    maxTermMonths: 120, // 10 years
    description: 'Жаратылыштын таза абасында, тоонун этегинде жайгашкан 2 кабаттуу коттедж. 6 сотых кызыл китеби бар короо, бассейн, очоккана, жашыл газон жана 2 унаага гараж.',
    descriptionRu: '2-этажный коттедж у подножия гор с чистейшим горным воздухом. Участок 6 соток с красной книгой, подогреваемый бассейн, барбекю зона, гараж на 2 авто.',
    features: [
      '6 сотых жеке жери (Кызыл китеп)',
      'Жылытылган жайкы бассейн жана сауна',
      'Камин жана чоң терраса',
      'Газдык автоматтык жылытуу (Viessmann)',
      'Коопсуздук тутуму жана видеого көзөмөл'
    ],
    featuresRu: [
      'Собственный участок 6 соток (Красная книга)',
      'Бассейн с подогревом и сауна',
      'Настоящий дровяной камин и большая терраса',
      'Немецкое газовое отопление Viessmann',
      'Видеонаблюдение и охрана'
    ],
    installmentOptions: {
      availableWithoutBank: true,
      fixedMarkupAnnualPercent: 8.5
    }
  },
  {
    id: 'prop-4',
    title: '«Ош Сити» 1 бөлмөлүү батир (Бизнес класс)',
    titleRu: '1-комнатная квартира в ЖК «Ош Сити» (Бизнес класс)',
    type: 'Батир (Квартира)',
    typeRu: 'Квартира',
    rooms: 1,
    areaSqM: 45,
    floor: 4,
    totalFloors: 9,
    priceUSD: 39500,
    locationCity: 'Ош',
    locationCityRu: 'Ош',
    district: 'Черемушки району',
    districtRu: 'Район Черемушки',
    address: 'Курманжан Датка көч. 88',
    addressRu: 'ул. Курманжан Датка 88',
    stateOfRepair: 'Евроремонт',
    stateOfRepairRu: 'Евроремонт',
    developer: '«Эмаком»',
    yearBuilt: 2023,
    documents: ['Кызыл китеп', 'Техпаспорт'],
    documentsRu: ['Красная книга', 'Техпаспорт'],
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 20,
    maxTermMonths: 72,
    description: 'Ош шаарынын борбордук бөлүгүндөгү 1 бөлмөлүү батир. Сулайман-Тоого жакын, инвестицияга жана ижарага берүүгө абдан ыңгайлуу.',
    descriptionRu: '1-комнатная квартира в центре города Ош. Вблизи Сулайман-Тоо, идеальный вариант для жизни и инвестиций под аренду.',
    features: [
      'Сулайман-Тоо коругуна жакын',
      'Толук эмерек жана тиричилик техникасы калат',
      'Газ, ысык/муздак суу туруктуу',
      'Тынч жана жашыл короо'
    ],
    featuresRu: [
      'Шаговая доступность к Сулайман-Тоо',
      'Вся мебель и бытовая техника остаются',
      'Стабильные коммуникации (газ, вода, отопление)',
      'Тихий благоустроенный двор'
    ],
    installmentOptions: {
      availableWithoutBank: true,
      fixedMarkupAnnualPercent: 9.0
    }
  },
  {
    id: 'prop-5',
    title: '«Изумруд» Таунхаусу (3 кабаттуу)',
    titleRu: '3-этажный Таунхаус в городке «Изумруд»',
    type: 'Таунхаус',
    typeRu: 'Таунхаус',
    rooms: 4,
    areaSqM: 185,
    priceUSD: 165000,
    locationCity: 'Бишкек',
    locationCityRu: 'Бишкек',
    district: 'Чыңгыз Айтматов пр. (Киргизия-1)',
    districtRu: 'пр. Чынгыза Айтматова (Киргизия-1)',
    address: 'Садовая көч. 45',
    addressRu: 'ул. Садовая 45',
    stateOfRepair: 'Жаңы ремонт',
    stateOfRepairRu: 'Новый ремонт',
    yearBuilt: 2023,
    documents: ['Кызыл китеп', 'Техпаспорт'],
    documentsRu: ['Красная книга', 'Техпаспорт'],
    imageUrl: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 25,
    maxTermMonths: 96,
    description: 'Киргизия-1 элиталык аймагындагы 3 кабаттуу заманбап таунхаус. Чакан жеке короосу, чатырындагы терраса (Rooftop lounge) жана жеке паркинг.',
    descriptionRu: 'Современный 3-этажный таунхаус в элитном районе Киргизия-1. Собственный дворик, терраса на крыше (Rooftop Lounge) и персональный паркинг.',
    features: [
      'Чатырдагы терраса (Барбекю зонасы)',
      '3 санитардык түйүн (ванна бөлмөлөрү)',
      'Жеке автономдуу жылытуу',
      'Элиталык кошуналар жана таза экология'
    ],
    featuresRu: [
      'Терраса на крыше с зоной BBQ',
      '3 санузла с премиальной сантехникой',
      'Автономное отопление',
      'Элитное окружение и чистый воздух'
    ],
    installmentOptions: {
      availableWithoutBank: true,
      fixedMarkupAnnualPercent: 8.8
    }
  },
  {
    id: 'prop-6',
    title: 'Чүй проспектисиндеги Коммерциялык Жай (1-кабат)',
    titleRu: 'Коммерческое помещение на пр. Чуй (1-й этаж)',
    type: 'Коммерциялык',
    typeRu: 'Коммерческая недвижимость',
    rooms: 3,
    areaSqM: 95,
    floor: 1,
    totalFloors: 10,
    priceUSD: 148000,
    locationCity: 'Бишкек',
    locationCityRu: 'Бишкек',
    district: 'Борбор (ЦУМ жаны)',
    districtRu: 'Центр (район ЦУМа)',
    address: 'Чүй пр. 115',
    addressRu: 'пр. Чуй 115',
    stateOfRepair: 'Жаңы ремонт',
    stateOfRepairRu: 'Новый ремонт',
    yearBuilt: 2022,
    documents: ['Кызыл китеп', 'Коммерциялык багыттагы Техпаспорт'],
    documentsRu: ['Красная книга', 'Техпаспорт коммерческого назначения'],
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    ],
    minDownPaymentPercent: 30,
    maxTermMonths: 60,
    description: 'Бишкек шаарынын так борборунда, жөө адамдар көп өтүүчү 1-катардагы коммерциялык жай. Банк филиалы, дарыкана, клиника, кофехана же кеңсе үчүн идеалдуу.',
    descriptionRu: 'Коммерческое помещение на 1-й линии прямо в центре Бишкека (район ЦУМа). Отдельный вход, витражные окна. Идеально под банк, аптеку, клинику или офис.',
    features: [
      'Чүй проспектисине чыккан өзүнчө кире бериш',
      'Витраждык чоң терезелер',
      'Үч фазалуу электр энергиясы (25 кВт)',
      'Тез кайтарымдуулугу жогору инвестиция'
    ],
    featuresRu: [
      'Отдельный вход с проспекта Чуй',
      'Большие витражные витринные окна',
      '3-фазное электричество мощностью 25 кВт',
      'Высокая инвестиционная окупаемость'
    ],
    installmentOptions: {
      availableWithoutBank: true,
      fixedMarkupAnnualPercent: 9.2
    }
  }
];
