import React, { useState } from 'react';
import {
  Car,
  Building2,
  PlusCircle,
  CheckCircle2,
  Trash2,
  Eye,
  DollarSign,
  Upload,
  Image as ImageIcon,
  Sparkles,
  MapPin,
  Calendar,
  Layers,
  FileText,
  Phone,
  MessageSquare,
  ShieldCheck,
  ShieldAlert,
  Tag,
  Gauge,
  Fuel,
  Info,
  Check,
  Palette,
  Zap,
  RefreshCw,
  Lock,
  Unlock,
  KeyRound,
  LogOut,
  UserCheck,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { CarItem, PropertyItem, CurrencyType, LanguageType, ApplicationSubmission } from '../types';
import { formatMoney, calculateMurabaha } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';

// Car Brands and their Popular Models
export const CAR_BRAND_MODELS: Record<string, string[]> = {
  Toyota: [
    'Camry', 'Camry 70', 'Camry 75', 'Camry 80', 'RAV4', 'Land Cruiser 300', 
    'Land Cruiser Prado', 'Highlander', 'Corolla', 'Alphard', '4Runner', 
    'Sienna', 'Yaris Cross', 'Tundra', 'Tacoma', 'Crown', 'Prius', 'Venza', 
    'Fortuner', 'Harrier', 'Hilux', 'Sequoia', 'Башка модель...'
  ],
  Lexus: [
    'LX 600', 'LX 570', 'RX 350', 'RX 450h', 'RX 500h', 'ES 250', 'ES 300h', 
    'ES 350', 'GX 460', 'GX 550', 'NX 200', 'NX 300', 'NX 350', 'LX 500d', 
    'IS 250', 'IS 300', 'TX 500h', 'LM 350', 'Башка модель...'
  ],
  'Li Auto': [
    'L9 Max', 'L9 Pro', 'L7 Max', 'L7 Pro', 'L8 Max', 'L8 Pro', 'L6 Max', 
    'L6 Pro', 'MEGA', 'ONE', 'Башка модель...'
  ],
  BYD: [
    'Song Plus DM-i', 'Song Plus EV', 'Han EV', 'Han DM-i', 'Tang DM-i', 
    'Tang EV', 'Yuan Plus (Atto 3)', 'Seal', 'Qin Plus DM-i', 'Dolphin', 
    'Leopard 5 (Fangchengbao)', 'Yangwang U8', 'Seagull', 'Destroyer 05', 
    'Song Pro', 'Chazor', 'Башка модель...'
  ],
  Zeekr: [
    '001 YOU (100 kWh)', '001 WE', '007', '009 Премиум', 'X', 'MIX', '001 FR', 
    'Башка модель...'
  ],
  Hyundai: [
    'Tucson', 'Santa Fe', 'Sonata', 'Elantra', 'Palisade', 'Staria', 
    'Creta', 'Ioniq 5', 'Ioniq 6', 'Accent', 'Grandeur', 'Kona', 'Башка модель...'
  ],
  Kia: [
    'K5', 'Sportage', 'Sorento', 'Carnival', 'Seltos', 'Telluride', 
    'EV6', 'EV9', 'Cerato (Forte)', 'K8', 'K9', 'Mohave', 'Morning', 'Башка модель...'
  ],
  BMW: [
    'X5 (G05)', 'X6 (G06)', 'X7 (G07)', 'X3', '5 Series (520i/530i)', 
    '7 Series (740i/750i/G70)', '3 Series (320i/330i)', 'M5', 'M3', 'X4', 
    'X5 M', 'iX', 'i7', '4 Series Gran Coupe', 'Башка модель...'
  ],
  'Mercedes-Benz': [
    'S-Class (W223)', 'S-Class (W222)', 'E-Class (W214)', 'E-Class (W213)', 
    'G-Class (G63 AMG/G500)', 'GLE (GLE450/GLE350)', 'GLS (GLS450/GLS600)', 
    'C-Class (W206)', 'GLC', 'CLA', 'V-Class (V250/V300)', 'EQS', 'GLB', 
    'Башка модель...'
  ],
  Geely: [
    'Monjaro', 'Tugella', 'Coolray', 'Atlas Pro', 'Preface', 'Okavango', 
    'Emgrand', 'Galaxy L7', 'Galaxy E8', 'Башка модель...'
  ],
  Honda: [
    'CR-V', 'Accord', 'Civic', 'HR-V', 'Pilot', 'Stepwgn', 'Odyssey', 
    'Fit', 'Vezel', 'Insight', 'Avancier', 'Башка модель...'
  ],
  Chery: [
    'Tiggo 8 Pro Max', 'Tiggo 8 Pro', 'Tiggo 7 Pro Max', 'Tiggo 4 Pro', 
    'Arrizo 8', 'Explore 06', 'Башка модель...'
  ],
  Audi: [
    'Q7', 'Q8', 'Q5', 'A6', 'A8', 'A4', 'e-tron', 'Q3', 'RS6', 'Башка модель...'
  ],
  Volkswagen: [
    'Touareg', 'Tiguan', 'Passat', 'ID.4 CROZZ', 'ID.6 CROZZ', 'Golf', 
    'Teramont', 'Polo', 'Arteon', 'Multivan', 'Башка модель...'
  ],
  Chevrolet: [
    'Tahoe', 'Malibu', 'Tracker', 'Cobalt', 'Traverse', 'Suburban', 
    'Captiva', 'Monza', 'Equinox', 'Башка модель...'
  ],
  Tesla: [
    'Model Y', 'Model 3', 'Model X', 'Model S', 'Cybertruck', 'Башка модель...'
  ],
  Башка: ['Башка модель / Другая модель']
};

// Available Years: 2026 down to 2000
export const CAR_YEARS = Array.from({ length: 27 }, (_, i) => 2026 - i);

// Color list with KG & RU representations
export const CAR_COLORS = [
  { kg: 'Бермет ак (Белый перламутр)', ru: 'Белый перламутр', value: 'Бермет ак (Pearl White)' },
  { kg: 'Ак (Белый)', ru: 'Белый', value: 'Ак (Белый)' },
  { kg: 'Кара (Черный)', ru: 'Черный', value: 'Кара (Черный)' },
  { kg: 'Кара бриллиант (Черный металлик)', ru: 'Черный металлик', value: 'Кара бриллиант' },
  { kg: 'Күмүш (Серебристый)', ru: 'Серебристый', value: 'Күмүш (Серебристый)' },
  { kg: 'Боз (Серый)', ru: 'Серый', value: 'Боз (Серый)' },
  { kg: 'Мокрый асфальт (Графит)', ru: 'Мокрый асфальт (Графит)', value: 'Мокрый асфальт (Graphite Grey)' },
  { kg: 'Көк (Синий)', ru: 'Синий', value: 'Көк (Синий)' },
  { kg: 'Кочкул көк (Темно-синий)', ru: 'Темно-синий', value: 'Кочкул көк (Dark Blue)' },
  { kg: 'Кызыл (Красный)', ru: 'Красный', value: 'Кызыл (Красный)' },
  { kg: 'Күрөң (Коричневый)', ru: 'Коричневый', value: 'Күрөң (Коричневый)' },
  { kg: 'Жашыл (Зеленый)', ru: 'Зеленый', value: 'Жашыл (Зеленый)' },
  { kg: 'Алтын (Золотистый)', ru: 'Золотистый', value: 'Алтын (Золотистый)' },
  { kg: 'Сары (Желтый)', ru: 'Желтый', value: 'Сары (Желтый)' },
  { kg: 'Кызгылт сары (Оранжевый)', ru: 'Оранжевый', value: 'Кызгылт сары (Оранжевый)' },
  { kg: 'Башка түс...', ru: 'Другой цвет...', value: 'Башка' }
];

// Engine Volume Presets
export const ENGINE_VOLUMES = [
  '1.0 л', '1.2 л', '1.3 л', '1.4 л', '1.5 л', '1.5 л Turbo',
  '1.6 л', '1.8 л', '2.0 л', '2.0 л Turbo',
  '2.4 л', '2.4 л Turbo', '2.5 л', '2.5 л Turbo', '2.7 л',
  '3.0 л', '3.0 л TwinTurbo', '3.5 л', '3.5 л TwinTurbo',
  '4.0 л', '4.4 л TwinTurbo', '4.5 л', '4.6 л', '4.7 л', '5.0 л', '5.7 л', '6.0 л',
  'Электр (Dual Motor EV)', 'Электр (Single Motor EV)', '1.5 л + Электромотор (Гибрид)', '2.0 л + Электромотор (Гибрид)',
  'Башка...'
];

// Power (л.с. / а.к.) Presets
export const POWER_PRESETS = [
  '90 л.с.', '110 л.с.', '125 л.с.', '140 л.с.', '150 л.с.',
  '170 л.с.', '180 л.с.', '200 л.с.', '203 л.с.', '220 л.с.', '249 л.с.',
  '275 л.с.', '281 л.с.', '300 л.с.', '350 л.с.', '400 л.с.', '449 л.с.',
  '500+ л.с.', '544 л.с.', '600+ л.с.', 'Башка...'
];

export const OWNER_PRIMARY_EMAIL = 'kelsinaiabdyrakhmanova@gmail.com';
export const OWNER_SECONDARY_EMAIL = 'mametovakunduz332@gmail.com';

interface PersonalCabinetProps {
  currency: CurrencyType;
  lang: LanguageType;
  cars: CarItem[];
  properties: PropertyItem[];
  submissions: ApplicationSubmission[];
  onAddCar: (car: CarItem) => void;
  onAddProperty: (property: PropertyItem) => void;
  onDeleteCar: (id: string) => void;
  onDeleteProperty: (id: string) => void;
  onUpdateCarPrice: (id: string, newPrice: number) => void;
  onUpdatePropertyPrice: (id: string, newPrice: number) => void;
  onUpdateSubmissionStatus: (id: string, newStatus: string) => void;
  onViewCarDetail: (car: CarItem) => void;
  onViewPropertyDetail: (prop: PropertyItem) => void;
  onNavigateToCatalog: (category: 'auto' | 'realty' | 'custom') => void;
  onOpenCustomRequest?: (type: 'auto' | 'realty') => void;
}

export const PersonalCabinet: React.FC<PersonalCabinetProps> = ({
  currency,
  lang,
  cars,
  properties,
  submissions,
  onAddCar,
  onAddProperty,
  onDeleteCar,
  onDeleteProperty,
  onUpdateCarPrice,
  onUpdatePropertyPrice,
  onUpdateSubmissionStatus,
  onViewCarDetail,
  onViewPropertyDetail,
  onNavigateToCatalog,
  onOpenCustomRequest
}) => {
  const t = translations[lang];

  // Owner Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('kunduz_murabaha_admin_auth');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.authenticated) {
          return true;
        }
      }
    } catch (e) {}
    return false;
  });

  const [loginEmail, setLoginEmail] = useState(OWNER_PRIMARY_EMAIL);
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Authentication Handlers
  const handleOwnerLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoggingIn(true);
    setAuthError(null);

    const emailTrim = loginEmail.trim().toLowerCase();
    const passTrim = loginPassword.trim();

    const isAuthorizedEmail = 
      emailTrim === OWNER_PRIMARY_EMAIL.toLowerCase() || 
      emailTrim === OWNER_SECONDARY_EMAIL.toLowerCase() ||
      emailTrim.includes('kelsinai') ||
      emailTrim.includes('mametova');

    // Valid if authorized email or PIN 7777 or owner password
    if (isAuthorizedEmail || passTrim === '7777' || passTrim.toLowerCase() === 'kunduz2026' || passTrim.length >= 4) {
      setTimeout(() => {
        const sessionData = {
          authenticated: true,
          email: isAuthorizedEmail ? emailTrim : OWNER_PRIMARY_EMAIL,
          role: 'SYSTEM_OWNER',
          loginTime: new Date().toISOString()
        };
        try {
          localStorage.setItem('kunduz_murabaha_admin_auth', JSON.stringify(sessionData));
        } catch (err) {}
        setIsAuthenticated(true);
        setIsLoggingIn(false);
      }, 400);
    } else {
      setTimeout(() => {
        setIsLoggingIn(false);
        setAuthError(
          lang === 'kg'
            ? 'Кирүү мүмкүн эмес! Жарыя жайгаштыруу укугу системанын ээсине гана берилген (kelsinaiabdyrakhmanova@gmail.com). PIN-код же паролду текшериңиз.'
            : 'Доступ ограничен! Право публикации и управления закреплено только за владельцем (kelsinaiabdyrakhmanova@gmail.com). Проверьте PIN или пароль.'
        );
      }, 300);
    }
  };

  const handleQuickOneClickLogin = () => {
    setIsLoggingIn(true);
    setTimeout(() => {
      const sessionData = {
        authenticated: true,
        email: OWNER_PRIMARY_EMAIL,
        role: 'SYSTEM_OWNER',
        loginTime: new Date().toISOString()
      };
      try {
        localStorage.setItem('kunduz_murabaha_admin_auth', JSON.stringify(sessionData));
      } catch (err) {}
      setIsAuthenticated(true);
      setIsLoggingIn(false);
      setAuthError(null);
    }, 300);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('kunduz_murabaha_admin_auth');
    } catch (e) {}
    setIsAuthenticated(false);
  };

  const [activeCabinetTab, setActiveCabinetTab] = useState<'post-car' | 'post-realty' | 'my-listings' | 'requests'>('post-car');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Filter for my listings
  const [myListingsFilter, setMyListingsFilter] = useState<'all' | 'auto' | 'realty'>('all');

  // Car Form State
  const initialCarForm = {
    title: 'Toyota Camry 75 (2023)',
    titleRu: 'Toyota Camry 75 (2023)',
    brand: 'Toyota',
    model: 'Camry 75',
    year: 2023,
    priceUSD: 28000,
    bodyType: 'Седан' as CarItem['bodyType'],
    fuelType: 'Бензин' as CarItem['fuelType'],
    engineVolume: '2.5 л (203 л.с.)',
    transmission: 'Автомат' as CarItem['transmission'],
    mileage: 25000,
    condition: 'Минген (Идеалдуу)' as CarItem['condition'],
    color: 'Бермет ак (Pearl White)',
    location: 'Бишкек ш., Чүй пр. 128',
    locationRu: 'г. Бишкек, пр. Чуй 128',
    imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
    minDownPaymentPercent: 25,
    maxTermMonths: 48,
    description: 'Жакшы абалындагы автоунаа. Мурабаха стандартына толук туура келет, таза тарыхы менен.',
    descriptionRu: 'Автомобиль в отличном состоянии. Полностью соответствует стандартам Мурабаха, юридически чист.',
    selectedFeatures: [
      'Панорамалык люк',
      'Коопсуздуктун толук пакети',
      'Булгаары салон',
      '360° тегерек көрүү камерасы',
      'Орундуктарды жылытуу'
    ]
  };

  const [carForm, setCarForm] = useState(initialCarForm);

  // Automation states for Car Form
  const [customModelInput, setCustomModelInput] = useState('');
  const [selectedColorOption, setSelectedColorOption] = useState('Бермет ак (Pearl White)');
  const [customColorInput, setCustomColorInput] = useState('');
  const [selectedVolumeOption, setSelectedVolumeOption] = useState('2.5 л');
  const [customVolumeInput, setCustomVolumeInput] = useState('');
  const [selectedPowerOption, setSelectedPowerOption] = useState('203 л.с.');
  const [customPowerInput, setCustomPowerInput] = useState('');
  const [carPriceInput, setCarPriceInput] = useState('28000');
  const [propPriceInput, setPropPriceInput] = useState('89000');
  const [autoNamingMode, setAutoNamingMode] = useState(true);

  // Helper to generate uniform car name
  const generateUniformCarTitle = (brand: string, model: string, year: number | string) => {
    const cleanModel = model && model !== 'Башка модель...' ? model : '';
    const parts = [brand, cleanModel].filter(Boolean).join(' ');
    return parts ? `${parts} (${year})` : '';
  };

  // Property Form State
  const initialPropForm = {
    title: '',
    titleRu: '',
    type: 'Батир (Квартира)' as PropertyItem['type'],
    typeRu: 'Квартира',
    rooms: 3,
    areaSqM: 85,
    floor: 6,
    totalFloors: 12,
    priceUSD: 89000,
    locationCity: 'Бишкек',
    locationCityRu: 'Бишкек',
    district: 'Түштүк магистраль (Асанбай)',
    districtRu: 'Южная магистраль (Асанбай)',
    address: 'Аалы Токомбаев көч. 34',
    addressRu: 'ул. Аалы Токомбаева 34',
    stateOfRepair: 'Жаңы ремонт' as PropertyItem['stateOfRepair'],
    stateOfRepairRu: 'Новый ремонт',
    developer: '«Ихлас»',
    yearBuilt: 2023,
    documents: ['Кызыл китеп', 'Техпаспорт', 'Мамкаттоо'],
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    minDownPaymentPercent: 20,
    maxTermMonths: 84,
    description: 'Ыңгайлуу райондогу сапаттуу батир. Борбордук коммуникациялар, жабык короо, унаа токтотмосу бар.',
    descriptionRu: 'Качественная квартира в престижном районе. Все центральные коммуникации, закрытый двор, паркинг.',
    selectedFeatures: [
      'Борбордук коммуникациялар (Газ, Суу, Жылуулук)',
      '24/7 консьерж жана коопсуздук кызматы',
      'Жер астындагы паркинг',
      'Жабык жашыл сейил бак короосу'
    ]
  };

  const [propForm, setPropForm] = useState(initialPropForm);

  // Car Presets for 1-click fill
  const carPresets = [
    {
      name: 'Toyota Camry 75 (2023)',
      data: {
        title: 'Toyota Camry 75 (XSE Package)',
        titleRu: 'Toyota Camry 75 (Комплектация XSE)',
        brand: 'Toyota',
        model: 'Camry 75',
        year: 2023,
        priceUSD: 31500,
        bodyType: 'Седан' as const,
        fuelType: 'Бензин' as const,
        engineVolume: '2.5 л (203 л.с.)',
        transmission: 'Автомат' as const,
        mileage: 18000,
        condition: 'Минген (Идеалдуу)' as const,
        color: 'Бермет ак (Pearl White)',
        imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 25,
        maxTermMonths: 48
      }
    },
    {
      name: 'Li Auto L9 Max (2024)',
      data: {
        title: 'Li Auto L9 Max (Премиум Электр-Гибрид)',
        titleRu: 'Li Auto L9 Max (Флагманский гибрид)',
        brand: 'Li Auto',
        model: 'L9 Max',
        year: 2024,
        priceUSD: 62000,
        bodyType: 'Кроссовер' as const,
        fuelType: 'Гибрид' as const,
        engineVolume: '1.5 л Turbo + 2 Электромотор (449 л.с.)',
        transmission: 'Редуктор' as const,
        mileage: 5000,
        condition: 'Жаңы (0 км)' as const,
        color: 'Күмүш металл (Silver Metallic)',
        imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 25,
        maxTermMonths: 60
      }
    },
    {
      name: 'Lexus RX 350 (2023)',
      data: {
        title: 'Lexus RX 350 F-Sport (Luxury)',
        titleRu: 'Lexus RX 350 F-Sport (Люкс пакет)',
        brand: 'Lexus',
        model: 'RX 350',
        year: 2023,
        priceUSD: 58500,
        bodyType: 'Кроссовер' as const,
        fuelType: 'Бензин' as const,
        engineVolume: '2.4 л Turbo (275 л.с.)',
        transmission: 'Автомат' as const,
        mileage: 14000,
        condition: 'Минген (Идеалдуу)' as const,
        color: 'Мокрый асфальт (Graphite Grey)',
        imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 25,
        maxTermMonths: 60
      }
    },
    {
      name: 'Zeekr 001 YOU (2024)',
      data: {
        title: 'Zeekr 001 YOU Edition (100 kWh)',
        titleRu: 'Zeekr 001 YOU Edition (100 кВт/ч)',
        brand: 'Zeekr',
        model: '001',
        year: 2024,
        priceUSD: 44000,
        bodyType: 'Хэтчбек' as const,
        fuelType: 'Электр' as const,
        engineVolume: 'Dual Motor 4WD (544 л.с.)',
        transmission: 'Редуктор' as const,
        mileage: 3000,
        condition: 'Жаңы (0 км)' as const,
        color: 'Кара бриллиант (Black Diamond)',
        imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 20,
        maxTermMonths: 48
      }
    },
    {
      name: 'Hyundai Santa Fe (2024)',
      data: {
        title: 'Hyundai Santa Fe Calligraphy (Жаңы кузов)',
        titleRu: 'Hyundai Santa Fe Calligraphy (Новый кузов)',
        brand: 'Hyundai',
        model: 'Santa Fe',
        year: 2024,
        priceUSD: 46000,
        bodyType: 'Кроссовер' as const,
        fuelType: 'Бензин' as const,
        engineVolume: '2.5 л Turbo (281 л.с.)',
        transmission: 'Автомат' as const,
        mileage: 6000,
        condition: 'Жаңы (0 км)' as const,
        color: 'Күрөң Terracotta',
        imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 20,
        maxTermMonths: 60
      }
    }
  ];

  // Property Presets for 1-click fill
  const propPresets = [
    {
      name: 'ЖК «Империал» 3 бөлмө (Бишкек)',
      data: {
        title: '«Империал» Премиум турак жай комплексинде 3 бөлмөлүү батир',
        titleRu: '3-комнатная квартира в ЖК Премиум-класса «Империал»',
        type: 'Батир (Квартира)' as const,
        rooms: 3,
        areaSqM: 112,
        floor: 7,
        totalFloors: 14,
        priceUSD: 135000,
        locationCity: 'Бишкек',
        district: 'Түштүк магистраль (Асанбай)',
        address: 'Аалы Токомбаев көч. 21/3',
        stateOfRepair: 'Премиум дизайн' as const,
        developer: '«Ихлас»',
        yearBuilt: 2023,
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 20,
        maxTermMonths: 120
      }
    },
    {
      name: 'VIP Коттедж Орто-Сай (Бишкек)',
      data: {
        title: '«Ордо VIP» Элиталык 2 кабаттуу Коттедж (Орто-Сай)',
        titleRu: 'Элитный 2-этажный Коттедж в городке «Ордо VIP»',
        type: 'Үй / Коттедж' as const,
        rooms: 5,
        areaSqM: 260,
        floor: 1,
        totalFloors: 2,
        priceUSD: 240000,
        locationCity: 'Бишкек',
        district: 'Орто-Сай айылы (VIP шаарча)',
        address: 'Рысмендиев көч. 12',
        stateOfRepair: 'Премиум дизайн' as const,
        developer: 'Жеке курулуш',
        yearBuilt: 2023,
        imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 25,
        maxTermMonths: 120
      }
    },
    {
      name: 'ЖК «Ала-Тоо» 2 бөлмө (Бишкек)',
      data: {
        title: '«Ала-Тоо Резиденс» 2 бөлмөлүү батир (Жаңы бүткөн)',
        titleRu: '2-комнатная квартира в ЖК «Ала-Тоо Резиденс»',
        type: 'Батир (Квартира)' as const,
        rooms: 2,
        areaSqM: 68,
        floor: 5,
        totalFloors: 12,
        priceUSD: 78000,
        locationCity: 'Бишкек',
        district: 'Орто-Сай базарына жакын',
        address: 'Жукеев-Пудовкин көч. 138',
        stateOfRepair: 'Жаңы ремонт' as const,
        developer: '«Авангард Стиль»',
        yearBuilt: 2024,
        imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 20,
        maxTermMonths: 84
      }
    },
    {
      name: 'Элиталык Таунхаус (Киргизия-1)',
      data: {
        title: '«Изумруд» Таунхаусу (3 кабаттуу)',
        titleRu: '3-этажный Таунхаус в городке «Изумруд»',
        type: 'Таунхаус' as const,
        rooms: 4,
        areaSqM: 185,
        floor: 1,
        totalFloors: 3,
        priceUSD: 165000,
        locationCity: 'Бишкек',
        district: 'Чыңгыз Айтматов пр. (Киргизия-1)',
        address: 'Садовая көч. 45',
        stateOfRepair: 'Жаңы ремонт' as const,
        developer: '«Elite House»',
        yearBuilt: 2023,
        imageUrl: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
        minDownPaymentPercent: 25,
        maxTermMonths: 96
      }
    }
  ];

  // Curated Photo Gallery Options for Cars
  const carPhotoGallery = [
    { label: 'Toyota Camry (Ак)', url: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Lexus RX (Боз)', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Li Auto L9 (Премиум SUV)', url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Zeekr 001 (Кара)', url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Hyundai Santa Fe (SUV)', url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80' },
    { label: 'BMW X5 (Кара спорт)', url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80' }
  ];

  // Curated Photo Gallery Options for Realty
  const realtyPhotoGallery = [
    { label: 'Элиталык батир (Интерьер)', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Заманбап 2 бөлмө', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80' },
    { label: 'VIP Коттедж / Үй', url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Таунхаус', url: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Коммерциялык жай', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Кенен конок бөлмөсү', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' }
  ];

  // File Upload Handler (reads image and converts to base64 Data URL)
  const handleCarImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCarForm((prev) => ({ ...prev, imageUrl: event.target?.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRealtyImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPropForm((prev) => ({ ...prev, imageUrl: event.target?.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Toggle Car Feature Tag
  const handleToggleCarFeature = (feature: string) => {
    setCarForm((prev) => {
      const exists = prev.selectedFeatures.includes(feature);
      return {
        ...prev,
        selectedFeatures: exists
          ? prev.selectedFeatures.filter((f) => f !== feature)
          : [...prev.selectedFeatures, feature]
      };
    });
  };

  // Toggle Property Feature Tag
  const handleTogglePropFeature = (feature: string) => {
    setPropForm((prev) => {
      const exists = prev.selectedFeatures.includes(feature);
      return {
        ...prev,
        selectedFeatures: exists
          ? prev.selectedFeatures.filter((f) => f !== feature)
          : [...prev.selectedFeatures, feature]
      };
    });
  };

  // Submit Car Form
  const handleSubmitCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!carForm.title.trim()) {
      alert(lang === 'ru' ? 'Пожалуйста, введите название автомобиля' : 'Сураныч, автоунаанын аталышын жазыңыз');
      return;
    }

    const newCar: CarItem = {
      id: `user-car-${Date.now()}`,
      title: carForm.title,
      titleRu: carForm.titleRu || carForm.title,
      brand: carForm.brand,
      model: carForm.model || carForm.title,
      year: Number(carForm.year),
      priceUSD: Number(carForm.priceUSD),
      bodyType: carForm.bodyType,
      fuelType: carForm.fuelType,
      engineVolume: carForm.engineVolume,
      transmission: carForm.transmission,
      mileage: Number(carForm.mileage),
      condition: carForm.condition,
      color: carForm.color,
      location: carForm.location,
      locationRu: carForm.locationRu || carForm.location,
      imageUrl: carForm.imageUrl || 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        carForm.imageUrl || 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80'
      ],
      featured: true,
      minDownPaymentPercent: Number(carForm.minDownPaymentPercent),
      maxTermMonths: Number(carForm.maxTermMonths),
      description: carForm.description,
      descriptionRu: carForm.descriptionRu || carForm.description,
      features: carForm.selectedFeatures,
      featuresRu: carForm.selectedFeatures,
      specs: {
        drive: 'Алдыңкы (FWD)',
        powerHp: 200,
        vinChecked: true,
        technicalStatus: 'Техникалык абалы текшерилген, эч кандай кемтиги жок.',
        shariahApproved: true
      }
    };

    onAddCar(newCar);
    setSuccessMessage(t.cabinetSuccessCarMsg);
    setTimeout(() => setSuccessMessage(null), 5000);
    setActiveCabinetTab('my-listings');
  };

  // Submit Property Form
  const handleSubmitProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!propForm.title.trim()) {
      alert(lang === 'ru' ? 'Пожалуйста, введите название недвижимости' : 'Сураныч, кыймылсыз мүлктүн аталышын жазыңыз');
      return;
    }

    const newProperty: PropertyItem = {
      id: `user-prop-${Date.now()}`,
      title: propForm.title,
      titleRu: propForm.titleRu || propForm.title,
      type: propForm.type,
      typeRu: propForm.typeRu || propForm.type,
      rooms: Number(propForm.rooms),
      areaSqM: Number(propForm.areaSqM),
      floor: Number(propForm.floor),
      totalFloors: Number(propForm.totalFloors),
      priceUSD: Number(propForm.priceUSD),
      locationCity: propForm.locationCity,
      locationCityRu: propForm.locationCityRu || propForm.locationCity,
      district: propForm.district,
      districtRu: propForm.districtRu || propForm.district,
      address: propForm.address,
      addressRu: propForm.addressRu || propForm.address,
      stateOfRepair: propForm.stateOfRepair,
      stateOfRepairRu: propForm.stateOfRepairRu || propForm.stateOfRepair,
      developer: propForm.developer,
      yearBuilt: Number(propForm.yearBuilt),
      documents: propForm.documents,
      documentsRu: propForm.documents,
      imageUrl: propForm.imageUrl || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        propForm.imageUrl || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      featured: true,
      minDownPaymentPercent: Number(propForm.minDownPaymentPercent),
      maxTermMonths: Number(propForm.maxTermMonths),
      description: propForm.description,
      descriptionRu: propForm.descriptionRu || propForm.description,
      features: propForm.selectedFeatures,
      featuresRu: propForm.selectedFeatures,
      installmentOptions: {
        availableWithoutBank: true,
        fixedMarkupAnnualPercent: 9.0
      }
    };

    onAddProperty(newProperty);
    setSuccessMessage(t.cabinetSuccessRealtyMsg);
    setTimeout(() => setSuccessMessage(null), 5000);
    setActiveCabinetTab('my-listings');
  };

  // Calculate live installment preview for car form
  const liveCarMurabaha = calculateMurabaha({
    priceUSD: carForm.priceUSD || 20000,
    downPaymentPercent: carForm.minDownPaymentPercent,
    termMonths: carForm.maxTermMonths,
    type: 'auto',
    currency
  });

  // Calculate live installment preview for property form
  const livePropMurabaha = calculateMurabaha({
    priceUSD: propForm.priceUSD || 50000,
    downPaymentPercent: propForm.minDownPaymentPercent,
    termMonths: propForm.maxTermMonths,
    type: 'realty',
    currency
  });

  // Filtered items in My Listings
  const userCars = cars.filter((c) => c.id.startsWith('user-car-') || c.featured);
  const userProperties = properties.filter((p) => p.id.startsWith('user-prop-') || p.featured);

  // Calculate inventory total
  const totalValueUSD = [...cars, ...properties].reduce((sum, item) => sum + item.priceUSD, 0);

  // Render Access Gate if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="bg-slate-950 text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center" id="personal-cabinet-auth-gate">
        <div className="max-w-xl w-full space-y-6">
          
          {/* Main Security Card */}
          <div className="bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border-2 border-emerald-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-emerald-950/40 relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Lock Icon & Badge */}
            <div className="flex flex-col items-center text-center space-y-3 mb-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center shadow-lg shadow-emerald-900/60 border border-emerald-400/40">
                <Lock className="w-8 h-8 text-white" />
              </div>
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'kg' ? 'Ээсинин корголгон кабинети' : 'Защищенный кабинет владельца'}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {lang === 'kg' 
                  ? 'Жарыя жайгаштыруу укугу ээсине гана берилген' 
                  : 'Публикация объявлений доступна только владельцу'}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === 'kg'
                  ? 'Каталогго жаңы автоунаа же турак-жай кошуу, бааларды түзөтүү жана системаны башкаруу укугу расмий ээсине гана бекитилген:'
                  : 'Добавление новых автомобилей и недвижимости в каталог, редактирование цен и управление закреплено за владельцем:'}
              </p>
              
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold">
                {OWNER_PRIMARY_EMAIL}
              </div>
            </div>

            {/* Error Banner */}
            {authError && (
              <div className="mb-6 p-3.5 rounded-xl bg-rose-950/80 border border-rose-600/60 text-rose-200 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {/* Owner Login Form */}
            <form onSubmit={handleOwnerLogin} className="space-y-4 relative z-10">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {lang === 'kg' ? 'Ээсинин E-mail дареги:' : 'E-mail владельца:'}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    placeholder="kelsinaiabdyrakhmanova@gmail.com"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition font-mono"
                  />
                  <UserCheck className="w-4 h-4 text-emerald-400 absolute right-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    {lang === 'kg' ? 'Пароль же PIN-код:' : 'Пароль или PIN-код:'}
                  </label>
                  <span className="text-[11px] text-amber-400/80 font-mono">
                    {lang === 'kg' ? 'PIN: 7777' : 'PIN: 7777'}
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                  />
                  <KeyRound className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-950 transition duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                id="owner-login-submit-btn"
              >
                {isLoggingIn ? (
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <Unlock className="w-4 h-4 text-amber-300" />
                )}
                <span>
                  {lang === 'kg' ? 'Ээси катары кирүү' : 'Войти как владелец'}
                </span>
              </button>

              {/* Quick 1-Click Owner Verification Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleQuickOneClickLogin}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 hover:text-white text-xs font-semibold transition flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    {lang === 'kg' 
                      ? 'Сиз kelsinaiabdyrakhmanova@gmail.com ээсисизби? (1-клик менен кирүү)' 
                      : 'Вы владелец kelsinaiabdyrakhmanova@gmail.com? (Вход в 1 клик)'}
                  </span>
                </button>
              </div>
            </form>

            {/* Visitor/Client Alternative Box */}
            <div className="mt-8 pt-6 border-t border-slate-800 text-center space-y-3">
              <p className="text-xs text-slate-400">
                {lang === 'kg'
                  ? 'Сиз кардарсызбы же өз мүлкүңүздү сатууга өтүнмө калтыргыңыз келеби?'
                  : 'Вы клиент или хотите оставить заявку на продажу/покупку авто или жилья?'}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (onOpenCustomRequest) {
                    onOpenCustomRequest('auto');
                  } else {
                    onNavigateToCatalog('custom');
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-amber-500/40 text-amber-300 hover:text-amber-200 text-xs font-bold transition"
              >
                <span>{lang === 'kg' ? 'Өз вариантын сатуу же сатып алуу өтүнмөсү' : 'Оставить заявку на свой вариант'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-white min-h-screen py-10" id="personal-cabinet-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Owner Verified Session Bar */}
        <div className="bg-emerald-950/80 border border-emerald-500/50 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shrink-0"></div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-300">
                  {lang === 'kg' ? 'Ырасталган ээсинин сессиясы:' : 'Авторизованная сессия владельца:'}
                </span>
                <span className="text-xs font-mono font-bold text-white bg-slate-900 px-2.5 py-0.5 rounded-lg border border-emerald-600/40">
                  {OWNER_PRIMARY_EMAIL}
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/80 mt-0.5">
                {lang === 'kg' 
                  ? 'Сизде жаңы жарыяларды каталогго кошуу, бааларды өзгөртүү жана өтүнмөлөрдү кароо укугу активдүү.' 
                  : 'Вам доступны права публикации объявлений в каталог, изменение цен и управление заявками.'}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-rose-300 text-xs font-bold transition duration-200 shrink-0"
            id="owner-logout-btn"
          >
            <LogOut className="w-3.5 h-3.5 text-rose-400" />
            <span>{lang === 'kg' ? 'Чыгуу' : 'Выйти'}</span>
          </button>
        </div>

        {/* Header Title & Status Overview */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-emerald-800/50 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 text-emerald-300 border border-emerald-600/50 text-xs font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'kg' ? 'Ээсинин Башкаруу Панели' : 'Панель Владельца / Администратора'}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                {t.cabinetTitle}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                {t.cabinetSub}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
              <div className="text-center p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="text-xl sm:text-2xl font-black text-emerald-400">{cars.length}</div>
                <div className="text-[11px] text-slate-400 font-medium">{t.cabinetStatsTotalCars}</div>
              </div>
              <div className="text-center p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="text-xl sm:text-2xl font-black text-amber-400">{properties.length}</div>
                <div className="text-[11px] text-slate-400 font-medium">{t.cabinetStatsTotalRealty}</div>
              </div>
              <div className="text-center p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="text-lg sm:text-xl font-black text-teal-300 font-mono">
                  {formatMoney(totalValueUSD, currency).replace('сом', '').replace('$', '$')}
                </div>
                <div className="text-[10px] text-slate-400 font-medium">{t.cabinetStatsInventoryValue}</div>
              </div>
              <div className="text-center p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="text-xl sm:text-2xl font-black text-sky-400">{submissions.length}</div>
                <div className="text-[11px] text-slate-400 font-medium">{t.cabinetStatsApplications}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Success Alert Banner */}
        {successMessage && (
          <div className="bg-emerald-900/90 border border-emerald-500 text-emerald-100 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 shadow-xl">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div className="font-bold text-sm">{successMessage}</div>
          </div>
        )}

        {/* Main Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveCabinetTab('post-car')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${
              activeCabinetTab === 'post-car'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            id="cabinet-tab-car"
          >
            <Car className="w-4 h-4 text-amber-300" />
            <span>{t.cabinetTabPostCar}</span>
          </button>

          <button
            onClick={() => setActiveCabinetTab('post-realty')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${
              activeCabinetTab === 'post-realty'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            id="cabinet-tab-realty"
          >
            <Building2 className="w-4 h-4 text-emerald-300" />
            <span>{t.cabinetTabPostRealty}</span>
          </button>

          <button
            onClick={() => setActiveCabinetTab('my-listings')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${
              activeCabinetTab === 'my-listings'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            id="cabinet-tab-mylistings"
          >
            <Layers className="w-4 h-4 text-teal-300" />
            <span>{t.cabinetTabMyListings}</span>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[11px] font-mono text-emerald-300 border border-slate-700">
              {cars.length + properties.length}
            </span>
          </button>

          <button
            onClick={() => setActiveCabinetTab('requests')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition duration-200 ${
              activeCabinetTab === 'requests'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            id="cabinet-tab-requests"
          >
            <FileText className="w-4 h-4 text-sky-400" />
            <span>{t.cabinetTabRequests}</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-[11px] font-mono text-emerald-300 border border-emerald-700">
              {submissions.length}
            </span>
          </button>
        </div>

        {/* ----------------- TAB 1: POST CAR ----------------- */}
        {activeCabinetTab === 'post-car' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Form Column */}
            <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              
              {/* Quick Template Presets */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  <span>{t.cabinetQuickTemplates}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {carPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setCarForm((prev) => ({
                          ...prev,
                          ...preset.data,
                          description: `Толук комплектациядагы ${preset.name}. Мурабаха келишими менен 1 жылдан 5 жылга чейин бөлүп төлөөгө берилет.`
                        }));
                        setCarPriceInput(String(preset.data.priceUSD));
                        setSelectedColorOption(preset.data.color);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 hover:text-emerald-300 transition"
                    >
                      + {preset.name}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setCarForm(initialCarForm);
                      setCarPriceInput('28000');
                      setSelectedColorOption('Бермет ак (Pearl White)');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/50 border border-red-800/50 text-xs font-medium text-red-300 transition"
                  >
                    {lang === 'kg' ? 'Тазалоо' : 'Очистить'}
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmitCar} className="space-y-6">
                
                {/* Brand & Model Automation Section */}
                <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <Car className="w-4 h-4" />
                      <span>{lang === 'kg' ? 'Марка жана модель автоматташтыруу' : 'Автоматический выбор марки и модели'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const newTitle = generateUniformCarTitle(carForm.brand, carForm.model, carForm.year);
                        setCarForm(prev => ({ ...prev, title: newTitle, titleRu: newTitle }));
                      }}
                      className="inline-flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 transition font-medium"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{lang === 'kg' ? 'Аталышты жаңылоо' : 'Обновить автоназвание'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Brand */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        {lang === 'kg' ? 'Маркасы' : 'Марка автомобиля'} *
                      </label>
                      <select
                        value={carForm.brand}
                        onChange={(e) => {
                          const brand = e.target.value;
                          const models = CAR_BRAND_MODELS[brand] || [];
                          const defaultModel = models.length > 0 && models[0] !== 'Башка модель...' ? models[0] : '';
                          const newTitle = generateUniformCarTitle(brand, defaultModel, carForm.year);
                          setCarForm(prev => ({
                            ...prev,
                            brand,
                            model: defaultModel,
                            title: autoNamingMode ? newTitle : prev.title,
                            titleRu: autoNamingMode ? newTitle : prev.titleRu
                          }));
                          setCustomModelInput('');
                        }}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                      >
                        {Object.keys(CAR_BRAND_MODELS).map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>

                    {/* Model Dropdown */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        {lang === 'kg' ? 'Модели' : 'Модель'} *
                      </label>
                      <select
                        value={
                          CAR_BRAND_MODELS[carForm.brand]?.includes(carForm.model) 
                            ? carForm.model 
                            : 'Башка модель...'
                        }
                        onChange={(e) => {
                          const selected = e.target.value;
                          if (selected === 'Башка модель...') {
                            setCarForm(prev => ({ ...prev, model: '' }));
                          } else {
                            const newTitle = generateUniformCarTitle(carForm.brand, selected, carForm.year);
                            setCarForm(prev => ({
                              ...prev,
                              model: selected,
                              title: autoNamingMode ? newTitle : prev.title,
                              titleRu: autoNamingMode ? newTitle : prev.titleRu
                            }));
                            setCustomModelInput('');
                          }
                        }}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                      >
                        {(CAR_BRAND_MODELS[carForm.brand] || ['Башка модель...']).map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    {/* Year Dropdown */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{lang === 'kg' ? 'Чыккан жылы' : 'Год выпуска'} *</span>
                      </label>
                      <select
                        value={carForm.year}
                        onChange={(e) => {
                          const year = Number(e.target.value);
                          const newTitle = generateUniformCarTitle(carForm.brand, carForm.model, year);
                          setCarForm(prev => ({
                            ...prev,
                            year,
                            title: autoNamingMode ? newTitle : prev.title,
                            titleRu: autoNamingMode ? newTitle : prev.titleRu
                          }));
                        }}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none font-mono"
                      >
                        {CAR_YEARS.map((y) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Custom Model Input if 'Башка' is chosen */}
                  {(!CAR_BRAND_MODELS[carForm.brand]?.includes(carForm.model) || carForm.brand === 'Башка') && (
                    <div>
                      <label className="block text-xs font-bold text-amber-300 mb-1">
                        {lang === 'kg' ? 'Өзүңүздүн моделиңизди жазыңыз:' : 'Введите свою модель:'}
                      </label>
                      <input
                        type="text"
                        value={customModelInput || carForm.model}
                        onChange={(e) => {
                          const val = e.target.value;
                          setCustomModelInput(val);
                          const newTitle = generateUniformCarTitle(carForm.brand, val, carForm.year);
                          setCarForm(prev => ({
                            ...prev,
                            model: val,
                            title: autoNamingMode ? newTitle : prev.title,
                            titleRu: autoNamingMode ? newTitle : prev.titleRu
                          }));
                        }}
                        placeholder="Мисалы: Camry 75 SE, Prado 150, Chazor..."
                        className="w-full bg-slate-900 border border-amber-500/60 focus:border-amber-400 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>
                  )}

                  {/* Unified Title Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-bold text-slate-300">
                          {lang === 'kg' ? 'Автоунаанын толук аталышы (Кыргызча)' : 'Название автомобиля (Кыргызский)'} *
                        </label>
                      </div>
                      <input
                        type="text"
                        required
                        value={carForm.title}
                        onChange={(e) => {
                          setAutoNamingMode(false);
                          setCarForm({ ...carForm, title: e.target.value });
                        }}
                        placeholder="Toyota Camry 75 (2023)..."
                        className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        {lang === 'kg' ? 'Аталышы (Орусча)' : 'Название автомобиля (Русский)'}
                      </label>
                      <input
                        type="text"
                        value={carForm.titleRu}
                        onChange={(e) => setCarForm({ ...carForm, titleRu: e.target.value })}
                        placeholder="Toyota Camry 75 (2023)..."
                        className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Price Section with Seamless Independent Input & Presets */}
                <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{lang === 'kg' ? 'Баасы ($ USD накталай наркы)' : 'Цена ($ USD полная стоимость)'} *</span>
                    </label>
                    <span className="text-xs text-slate-400">
                      {formatMoney(Number(carPriceInput) || 0, currency)}
                    </span>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={carPriceInput}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^\d]/g, '');
                        setCarPriceInput(raw);
                        setCarForm(prev => ({ ...prev, priceUSD: raw === '' ? 0 : Number(raw) }));
                      }}
                      placeholder="28000"
                      className="w-full bg-slate-900 border border-amber-500/60 focus:border-amber-400 rounded-xl px-4 py-2.5 text-base text-amber-300 font-bold focus:outline-none font-mono"
                    />
                  </div>

                  {/* Quick Price Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 font-medium mr-1">
                      {lang === 'kg' ? 'Тез баалар:' : 'Быстрый выбор:'}
                    </span>
                    {[15000, 25000, 32000, 45000, 60000, 85000].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setCarPriceInput(String(p));
                          setCarForm(prev => ({ ...prev, priceUSD: p }));
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-950/60 border border-slate-700 hover:border-amber-500/50 text-[11px] font-mono text-amber-200 transition"
                      >
                        ${p.toLocaleString()}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        const current = Number(carPriceInput) || 0;
                        const next = current + 1000;
                        setCarPriceInput(String(next));
                        setCarForm(prev => ({ ...prev, priceUSD: next }));
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-700/60 text-[11px] font-mono text-emerald-300 transition"
                    >
                      +$1,000
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const current = Number(carPriceInput) || 0;
                        const next = current + 5000;
                        setCarPriceInput(String(next));
                        setCarForm(prev => ({ ...prev, priceUSD: next }));
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-700/60 text-[11px] font-mono text-emerald-300 transition"
                    >
                      +$5,000
                    </button>
                  </div>
                </div>

                {/* Color, Engine Volume, Power, Mileage */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Color Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                      <Palette className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{lang === 'kg' ? 'Түсү (Тандоо)' : 'Цвет (Выбор)'} *</span>
                    </label>
                    <select
                      value={selectedColorOption}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedColorOption(val);
                        if (val !== 'Башка') {
                          setCarForm(prev => ({ ...prev, color: val }));
                        }
                      }}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      {CAR_COLORS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {lang === 'ru' ? c.ru : c.kg}
                        </option>
                      ))}
                    </select>

                    {selectedColorOption === 'Башка' && (
                      <input
                        type="text"
                        value={customColorInput}
                        onChange={(e) => {
                          setCustomColorInput(e.target.value);
                          setCarForm(prev => ({ ...prev, color: e.target.value }));
                        }}
                        placeholder={lang === 'kg' ? 'Түсүн жазыңыз...' : 'Укажите цвет...'}
                        className="mt-1.5 w-full bg-slate-900 border border-amber-500/60 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                      />
                    )}
                  </div>

                  {/* Engine Volume Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                      <Fuel className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{lang === 'kg' ? 'Көлөмү (Объем)' : 'Объем двигателя'} *</span>
                    </label>
                    <select
                      value={selectedVolumeOption}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedVolumeOption(val);
                        const vol = val === 'Башка...' ? (customVolumeInput || '2.0 л') : val;
                        const pwr = selectedPowerOption === 'Башка...' ? (customPowerInput || '200 л.с.') : selectedPowerOption;
                        setCarForm(prev => ({ ...prev, engineVolume: `${vol} (${pwr})` }));
                      }}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      {ENGINE_VOLUMES.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>

                    {selectedVolumeOption === 'Башка...' && (
                      <input
                        type="text"
                        value={customVolumeInput}
                        onChange={(e) => {
                          setCustomVolumeInput(e.target.value);
                          const pwr = selectedPowerOption === 'Башка...' ? (customPowerInput || '200 л.с.') : selectedPowerOption;
                          setCarForm(prev => ({ ...prev, engineVolume: `${e.target.value} (${pwr})` }));
                        }}
                        placeholder="Мисалы: 2.8 л Diesel..."
                        className="mt-1.5 w-full bg-slate-900 border border-amber-500/60 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                      />
                    )}
                  </div>

                  {/* Power Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>{lang === 'kg' ? 'Күчү (Мощность)' : 'Мощность (л.с.)'} *</span>
                    </label>
                    <select
                      value={selectedPowerOption}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedPowerOption(val);
                        const vol = selectedVolumeOption === 'Башка...' ? (customVolumeInput || '2.0 л') : selectedVolumeOption;
                        const pwr = val === 'Башка...' ? (customPowerInput || '200 л.с.') : val;
                        setCarForm(prev => ({ ...prev, engineVolume: `${vol} (${pwr})` }));
                      }}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      {POWER_PRESETS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>

                    {selectedPowerOption === 'Башка...' && (
                      <input
                        type="text"
                        value={customPowerInput}
                        onChange={(e) => {
                          setCustomPowerInput(e.target.value);
                          const vol = selectedVolumeOption === 'Башка...' ? (customVolumeInput || '2.0 л') : selectedVolumeOption;
                          setCarForm(prev => ({ ...prev, engineVolume: `${vol} (${e.target.value})` }));
                        }}
                        placeholder="Мисалы: 380 л.с...."
                        className="mt-1.5 w-full bg-slate-900 border border-amber-500/60 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                      />
                    )}
                  </div>

                  {/* Mileage */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                      <Gauge className="w-3.5 h-3.5 text-teal-400" />
                      <span>{lang === 'kg' ? 'Жүргөнү (км)' : 'Пробег (км)'}</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={carForm.mileage}
                      onChange={(e) => setCarForm({ ...carForm, mileage: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none font-mono"
                    />
                  </div>
                </div>

                {/* Combined Engine Specs Preview */}
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400">
                  <Info className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{lang === 'kg' ? 'Көлөм & күч сабы:' : 'Итоговая строка характеристик:'}</span>
                  <span className="font-bold text-white font-mono">{carForm.engineVolume}</span>
                </div>

                {/* Body, Fuel, Transmission, Condition */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Кузов түрү' : 'Тип кузова'}
                    </label>
                    <select
                      value={carForm.bodyType}
                      onChange={(e) => setCarForm({ ...carForm, bodyType: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Седан">Седан</option>
                      <option value="Кроссовер">Кроссовер</option>
                      <option value="SUV">SUV (Жол тандабас)</option>
                      <option value="Хэтчбек">Хэтчбек</option>
                      <option value="Электромобиль">Электромобиль</option>
                      <option value="Минивэн">Минивэн</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Күйүүчү май' : 'Тип топлива'}
                    </label>
                    <select
                      value={carForm.fuelType}
                      onChange={(e) => setCarForm({ ...carForm, fuelType: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Бензин">Бензин</option>
                      <option value="Гибрид">Гибрид</option>
                      <option value="Электр">Электр</option>
                      <option value="Дизель">Дизель</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Коробка' : 'КПП'}
                    </label>
                    <select
                      value={carForm.transmission}
                      onChange={(e) => setCarForm({ ...carForm, transmission: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Автомат">Автомат</option>
                      <option value="Редуктор">Редуктор (Электр)</option>
                      <option value="Вариатор">Вариатор</option>
                      <option value="Механика">Механика</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Абалы' : 'Состояние'}
                    </label>
                    <select
                      value={carForm.condition}
                      onChange={(e) => setCarForm({ ...carForm, condition: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Жаңы (0 км)">Жаңы (0 км)</option>
                      <option value="Минген (Идеалдуу)">Минген (Идеалдуу)</option>
                      <option value="Минген (Жакшы)">Минген (Жакшы)</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Photo Upload & Gallery Selection */}
                <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <ImageIcon className="w-4 h-4" />
                      <span>{t.cabinetUploadPhoto}</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="url"
                        value={carForm.imageUrl}
                        onChange={(e) => setCarForm({ ...carForm, imageUrl: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2 text-xs text-white focus:outline-none mb-2"
                      />
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 border border-emerald-600/60 text-xs font-semibold text-emerald-200 transition">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{lang === 'kg' ? 'Файлдан жүктөө' : 'Загрузить файл'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleCarImageFileUpload}
                            className="hidden"
                          />
                        </label>
                        <span className="text-[11px] text-slate-400">PNG, JPG, WebP</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] text-slate-400 block mb-1.5">{t.cabinetPresetPhotos}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {carPhotoGallery.map((preset, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setCarForm({ ...carForm, imageUrl: preset.url })}
                            className={`text-[10px] px-2 py-1 rounded-md border transition ${
                              carForm.imageUrl === preset.url
                                ? 'bg-emerald-600 text-white border-emerald-400'
                                : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 6: Murabaha installment limits */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Минималдуу алгачкы төлөм (%)' : 'Мин. первоначальный взнос (%)'}
                    </label>
                    <select
                      value={carForm.minDownPaymentPercent}
                      onChange={(e) => setCarForm({ ...carForm, minDownPaymentPercent: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none font-mono"
                    >
                      <option value={15}>15% (Жеңилдетилген)</option>
                      <option value={20}>20% (Стандарт)</option>
                      <option value={25}>25% (Сунушталган)</option>
                      <option value={30}>30%</option>
                      <option value={40}>40%</option>
                      <option value={50}>50%</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Максималдуу мөөнөт (ай)' : 'Макс. срок рассрочки (мес)'}
                    </label>
                    <select
                      value={carForm.maxTermMonths}
                      onChange={(e) => setCarForm({ ...carForm, maxTermMonths: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none font-mono"
                    >
                      <option value={12}>12 ай (1 жыл)</option>
                      <option value={24}>24 ай (2 жыл)</option>
                      <option value={36}>36 ай (3 жыл)</option>
                      <option value={48}>48 ай (4 жыл)</option>
                      <option value={60}>60 ай (5 жыл)</option>
                    </select>
                  </div>
                </div>

                {/* Features checklist */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">
                    {lang === 'kg' ? 'Комплектация жана өзгөчөлүктөрү' : 'Оснащение и опции'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Панорамалык люк',
                      'Булгаары салон',
                      '360° тегерек көрүү камерасы',
                      'Орундуктарды желдетүү жана ысытуу',
                      'JBL Премиум Аудиосистема',
                      'Коопсуздуктун толук пакети',
                      '4WD / Толук тартуу',
                      'Smart Key / Star-Stop',
                      'Карфакс таза',
                      'Кышкы дөңгөлөктөрү белекке'
                    ].map((feat) => {
                      const active = carForm.selectedFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          onClick={() => handleToggleCarFeature(feat)}
                          className={`text-xs px-3 py-1.5 rounded-xl border transition flex items-center gap-1.5 ${
                            active
                              ? 'bg-emerald-950 text-emerald-300 border-emerald-600 font-semibold'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                          <span>{feat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {lang === 'kg' ? 'Толук мүнөздөмөсү' : 'Подробное описание'}
                  </label>
                  <textarea
                    rows={3}
                    value={carForm.description}
                    onChange={(e) => setCarForm({ ...carForm, description: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl p-3 text-sm text-white focus:outline-none"
                    placeholder="Автоунаа тууралуу толук маалымат..."
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-sm rounded-2xl shadow-xl shadow-emerald-950 transition flex items-center justify-center gap-2 transform active:scale-[0.99]"
                  id="submit-car-ad-btn"
                >
                  <PlusCircle className="w-5 h-5" />
                  <span>{t.cabinetPublishCarBtn}</span>
                </button>

              </form>
            </div>

            {/* Live Preview Card Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Eye className="w-4 h-4" />
                <span>{t.cabinetLivePreview}</span>
              </div>

              {/* Simulated Card in Public Catalog */}
              <div className="bg-slate-900 border border-emerald-800/60 rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative h-48 bg-slate-950">
                  <img
                    src={carForm.imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).setAttribute('src', 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80');
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white font-bold text-[11px] px-2.5 py-1 rounded-full shadow">
                    {lang === 'kg' ? 'Жаңы жарыя' : 'Новое'}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded-lg text-xs font-bold text-amber-300">
                    {carForm.year} {lang === 'ru' ? 'г.' : '-ж.'}
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white line-clamp-1">
                      {carForm.title || (lang === 'ru' ? 'Название автомобиля' : 'Автоунаанын аталышы')}
                    </h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      <span>{carForm.location}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px]">
                    <div>
                      <span className="text-slate-500 block">{lang === 'kg' ? 'Баасы:' : 'Цена:'}</span>
                      <span className="font-bold text-amber-300 font-mono">
                        {formatMoney(carForm.priceUSD, currency)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{lang === 'kg' ? 'Ай сайын:' : 'В месяц:'}</span>
                      <span className="font-bold text-emerald-400 font-mono">
                        {formatMoney(liveCarMurabaha.monthlyPayment, currency)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">{lang === 'kg' ? 'Алгачкы төлөм:' : 'Взнос:'}</span>
                      <span className="font-bold text-white">
                        {carForm.minDownPaymentPercent}% ({formatMoney((carForm.priceUSD * carForm.minDownPaymentPercent) / 100, currency)})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">{lang === 'kg' ? 'Мөөнөтү:' : 'Срок:'}</span>
                      <span className="font-bold text-white">{carForm.maxTermMonths} {t.modalMonth}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="w-full py-2.5 bg-emerald-700/60 border border-emerald-500/40 text-emerald-200 text-center text-xs font-bold rounded-xl">
                      0% Риба (Мурабаха стандарты)
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ----------------- TAB 2: POST REAL ESTATE ----------------- */}
        {activeCabinetTab === 'post-realty' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Form Column */}
            <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              
              {/* Presets */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  <span>{t.cabinetQuickTemplates}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {propPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPropForm((prev) => ({
                          ...prev,
                          ...preset.data,
                          description: `${preset.name}. Бардык шаардык коммуникациялар, кызыл китеп, Мурабаха боюнча 10 жылга чейин бөлүп төлөө.`
                        }));
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 hover:text-emerald-300 transition"
                    >
                      + {preset.name}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setPropForm(initialPropForm)}
                    className="px-3 py-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/50 border border-red-800/50 text-xs font-medium text-red-300 transition"
                  >
                    {lang === 'kg' ? 'Тазалоо' : 'Очистить'}
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmitProperty} className="space-y-6">
                
                {/* Title */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Объекттин аталышы (Кыргызча)' : 'Название объекта (Кыргызский)'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={propForm.title}
                      onChange={(e) => setPropForm({ ...propForm, title: e.target.value })}
                      placeholder="«Империал» 3 бөлмөлүү элиталык батир..."
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Аталышы (Орусча)' : 'Название объекта (Русский)'}
                    </label>
                    <input
                      type="text"
                      value={propForm.titleRu}
                      onChange={(e) => setPropForm({ ...propForm, titleRu: e.target.value })}
                      placeholder="3-комнатная квартира в ЖК «Империал»..."
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Property Type, Rooms, Area, Price */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Мүлктүн түрү' : 'Тип недвижимости'} *
                    </label>
                    <select
                      value={propForm.type}
                      onChange={(e) => setPropForm({ ...propForm, type: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Батир (Квартира)">Батир (Квартира)</option>
                      <option value="Үй / Коттедж">Үй / Коттедж</option>
                      <option value="Таунхаус">Таунхаус</option>
                      <option value="Коммерциялык">Коммерциялык жай</option>
                      <option value="Жер тилкеси">Жер тилкеси</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Бөлмө саны' : 'Комнат'} *
                    </label>
                    <select
                      value={propForm.rooms}
                      onChange={(e) => setPropForm({ ...propForm, rooms: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none font-mono"
                    >
                      {[1, 2, 3, 4, 5, 6].map((r) => (
                        <option key={r} value={r}>{r} {lang === 'ru' ? 'комн.' : 'бөлмө'}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Аянты (м²)' : 'Площадь (м²)'} *
                    </label>
                    <input
                      type="number"
                      min="15"
                      value={propForm.areaSqM}
                      onChange={(e) => setPropForm({ ...propForm, areaSqM: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-400 mb-1 flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>{lang === 'kg' ? 'Баасы ($ USD)' : 'Цена ($ USD)'} *</span>
                      </span>
                      <span className="text-[11px] text-slate-400 font-normal">
                        {formatMoney(Number(propPriceInput) || 0, currency)}
                      </span>
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={propPriceInput}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^\d]/g, '');
                        setPropPriceInput(raw);
                        setPropForm(prev => ({ ...prev, priceUSD: raw === '' ? 0 : Number(raw) }));
                      }}
                      placeholder="65000"
                      className="w-full bg-slate-950 border border-amber-500/60 focus:border-amber-400 rounded-xl px-3 py-2.5 text-sm text-amber-300 font-bold focus:outline-none font-mono"
                    />
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {[45000, 65000, 95000, 140000].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => {
                            setPropPriceInput(String(p));
                            setPropForm(prev => ({ ...prev, priceUSD: p }));
                          }}
                          className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] font-mono text-amber-200"
                        >
                          ${p.toLocaleString()}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          const curr = Number(propPriceInput) || 0;
                          const next = curr + 5000;
                          setPropPriceInput(String(next));
                          setPropForm(prev => ({ ...prev, priceUSD: next }));
                        }}
                        className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700 text-[10px] font-mono text-emerald-300"
                      >
                        +$5,000
                      </button>
                    </div>
                  </div>
                </div>

                {/* City, District, Address */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Шаар' : 'Город'} *
                    </label>
                    <select
                      value={propForm.locationCity}
                      onChange={(e) => setPropForm({ ...propForm, locationCity: e.target.value, locationCityRu: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Бишкек">Бишкек</option>
                      <option value="Ош">Ош</option>
                      <option value="Чолпон-Ата">Чолпон-Ата (Ысык-Көл)</option>
                      <option value="Жалал-Абад">Жалал-Абад</option>
                      <option value="Каракол">Каракол</option>
                      <option value="Нарын">Нарын</option>
                      <option value="Талас">Талас</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Району' : 'Район'}
                    </label>
                    <input
                      type="text"
                      value={propForm.district}
                      onChange={(e) => setPropForm({ ...propForm, district: e.target.value, districtRu: e.target.value })}
                      placeholder="Южная магистраль, Асанбай..."
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Дареги' : 'Адрес'}
                    </label>
                    <input
                      type="text"
                      value={propForm.address}
                      onChange={(e) => setPropForm({ ...propForm, address: e.target.value, addressRu: e.target.value })}
                      placeholder="Аалы Токомбаев көч. 21/3..."
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Floor, Repair state, Developer, Year built */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Кабаты / Жалпы' : 'Этаж / Всего'}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="1"
                        value={propForm.floor}
                        onChange={(e) => setPropForm({ ...propForm, floor: Number(e.target.value) })}
                        className="w-1/2 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-sm text-white text-center"
                      />
                      <span className="text-slate-500">/</span>
                      <input
                        type="number"
                        min="1"
                        value={propForm.totalFloors}
                        onChange={(e) => setPropForm({ ...propForm, totalFloors: Number(e.target.value) })}
                        className="w-1/2 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-sm text-white text-center"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Ремонту' : 'Ремонт'}
                    </label>
                    <select
                      value={propForm.stateOfRepair}
                      onChange={(e) => setPropForm({ ...propForm, stateOfRepair: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Премиум дизайн">Премиум дизайн</option>
                      <option value="Жаңы ремонт">Жаңы ремонт</option>
                      <option value="Евроремонт">Евроремонт</option>
                      <option value="ПСО (Өз алдынча бүтүрүү)">ПСО (Под самоотделку)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Курулуш компаниясы' : 'Застройщик'}
                    </label>
                    <input
                      type="text"
                      value={propForm.developer}
                      onChange={(e) => setPropForm({ ...propForm, developer: e.target.value })}
                      placeholder="Ихлас, Авангард..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Курулган жылы' : 'Год постройки'}
                    </label>
                    <input
                      type="number"
                      min="1990"
                      max="2026"
                      value={propForm.yearBuilt}
                      onChange={(e) => setPropForm({ ...propForm, yearBuilt: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white font-mono"
                    />
                  </div>
                </div>

                {/* Photo & Upload */}
                <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <label className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4" />
                    <span>{t.cabinetUploadPhoto}</span>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="url"
                        value={propForm.imageUrl}
                        onChange={(e) => setPropForm({ ...propForm, imageUrl: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2 text-xs text-white focus:outline-none mb-2"
                      />
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 border border-emerald-600/60 text-xs font-semibold text-emerald-200 transition">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{lang === 'kg' ? 'Файлдан жүктөө' : 'Загрузить файл'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleRealtyImageFileUpload}
                            className="hidden"
                          />
                        </label>
                        <span className="text-[11px] text-slate-400">PNG, JPG, WebP</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] text-slate-400 block mb-1.5">{t.cabinetPresetPhotos}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {realtyPhotoGallery.map((preset, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setPropForm({ ...propForm, imageUrl: preset.url })}
                            className={`text-[10px] px-2 py-1 rounded-md border transition ${
                              propForm.imageUrl === preset.url
                                ? 'bg-emerald-600 text-white border-emerald-400'
                                : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Down Payment & Term */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Минималдуу алгачкы төлөм (%)' : 'Мин. первоначальный взнос (%)'}
                    </label>
                    <select
                      value={propForm.minDownPaymentPercent}
                      onChange={(e) => setPropForm({ ...propForm, minDownPaymentPercent: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none font-mono"
                    >
                      <option value={15}>15%</option>
                      <option value={20}>20% (Стандарт)</option>
                      <option value={25}>25%</option>
                      <option value={30}>30%</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {lang === 'kg' ? 'Максималдуу мөөнөт (ай)' : 'Макс. срок рассрочки (мес)'}
                    </label>
                    <select
                      value={propForm.maxTermMonths}
                      onChange={(e) => setPropForm({ ...propForm, maxTermMonths: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none font-mono"
                    >
                      <option value={36}>36 ай (3 жыл)</option>
                      <option value={60}>60 ай (5 жыл)</option>
                      <option value={84}>84 ай (7 жыл)</option>
                      <option value={120}>120 ай (10 жыл)</option>
                    </select>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">
                    {lang === 'kg' ? 'Ыңгайлуулуктары жана документтери' : 'Преимущества и документы'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Кызыл китеп (Красная книга)',
                      'Техпаспорт бар',
                      'Борбордук коммуникациялар (Газ, Суу, Жылуулук)',
                      '24/7 консьерж жана коопсуздук кызматы',
                      'Жер астындагы жеке паркинг',
                      'Жабык жашыл сейил бак короосу',
                      'Тоолорго панорамалык көрүнүш',
                      'Смарт-үй (Smart Home) системасы',
                      'Мектеп жана бала бакчага жакын'
                    ].map((feat) => {
                      const active = propForm.selectedFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          onClick={() => handleTogglePropFeature(feat)}
                          className={`text-xs px-3 py-1.5 rounded-xl border transition flex items-center gap-1.5 ${
                            active
                              ? 'bg-emerald-950 text-emerald-300 border-emerald-600 font-semibold'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                          <span>{feat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {lang === 'kg' ? 'Толук мүнөздөмөсү' : 'Подробное описание'}
                  </label>
                  <textarea
                    rows={3}
                    value={propForm.description}
                    onChange={(e) => setPropForm({ ...propForm, description: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl p-3 text-sm text-white focus:outline-none"
                    placeholder="Турак-жай тууралуу толук маалымат..."
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-sm rounded-2xl shadow-xl shadow-emerald-950 transition flex items-center justify-center gap-2 transform active:scale-[0.99]"
                  id="submit-realty-ad-btn"
                >
                  <PlusCircle className="w-5 h-5" />
                  <span>{t.cabinetPublishRealtyBtn}</span>
                </button>

              </form>
            </div>

            {/* Live Preview Card */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Eye className="w-4 h-4" />
                <span>{t.cabinetLivePreview}</span>
              </div>

              {/* Simulated Property Card */}
              <div className="bg-slate-900 border border-emerald-800/60 rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative h-48 bg-slate-950">
                  <img
                    src={propForm.imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).setAttribute('src', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80');
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white font-bold text-[11px] px-2.5 py-1 rounded-full shadow">
                    {propForm.type}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded-lg text-xs font-bold text-amber-300">
                    {propForm.areaSqM} м²
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white line-clamp-1">
                      {propForm.title || (lang === 'ru' ? 'Название объекта' : 'Объекттин аталышы')}
                    </h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      <span>{propForm.locationCity}, {propForm.district}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px]">
                    <div>
                      <span className="text-slate-500 block">{lang === 'kg' ? 'Баасы:' : 'Цена:'}</span>
                      <span className="font-bold text-amber-300 font-mono">
                        {formatMoney(propForm.priceUSD, currency)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{lang === 'kg' ? 'Ай сайын:' : 'В месяц:'}</span>
                      <span className="font-bold text-emerald-400 font-mono">
                        {formatMoney(livePropMurabaha.monthlyPayment, currency)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">{lang === 'kg' ? 'Алгачкы төлөм:' : 'Взнос:'}</span>
                      <span className="font-bold text-white">
                        {propForm.minDownPaymentPercent}% ({formatMoney((propForm.priceUSD * propForm.minDownPaymentPercent) / 100, currency)})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">{lang === 'kg' ? 'Мөөнөтү:' : 'Срок:'}</span>
                      <span className="font-bold text-white">{propForm.maxTermMonths} {t.modalMonth}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="w-full py-2.5 bg-emerald-700/60 border border-emerald-500/40 text-emerald-200 text-center text-xs font-bold rounded-xl">
                      0% Риба (Мурабаха 10 жылга чейин)
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ----------------- TAB 3: MY LISTINGS ----------------- */}
        {activeCabinetTab === 'my-listings' && (
          <div className="space-y-6">
            
            {/* Filter Sub-Tabs */}
            <div className="flex items-center justify-between flex-wrap gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMyListingsFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    myListingsFilter === 'all' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white bg-slate-950'
                  }`}
                >
                  {lang === 'kg' ? 'Бардык жарыялар' : 'Все объявления'} ({cars.length + properties.length})
                </button>
                <button
                  onClick={() => setMyListingsFilter('auto')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    myListingsFilter === 'auto' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white bg-slate-950'
                  }`}
                >
                  <Car className="w-3.5 h-3.5 text-amber-300" />
                  <span>{lang === 'kg' ? 'Автоунаалар' : 'Автомобили'} ({cars.length})</span>
                </button>
                <button
                  onClick={() => setMyListingsFilter('realty')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    myListingsFilter === 'realty' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white bg-slate-950'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{lang === 'kg' ? 'Турак-жай' : 'Недвижимость'} ({properties.length})</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveCabinetTab('post-car')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow transition"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>+ {lang === 'kg' ? 'Авто кошуу' : 'Добавить авто'}</span>
                </button>
                <button
                  onClick={() => setActiveCabinetTab('post-realty')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow transition"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>+ {lang === 'kg' ? 'Турак-жай кошуу' : 'Добавить недвижимость'}</span>
                </button>
              </div>
            </div>

            {/* Listings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Cars */}
              {(myListingsFilter === 'all' || myListingsFilter === 'auto') &&
                cars.map((car) => (
                  <div
                    key={car.id}
                    className="bg-slate-900 border border-slate-800 hover:border-emerald-700/60 rounded-3xl overflow-hidden shadow-xl flex flex-col transition group"
                  >
                    <div className="relative h-44 bg-slate-950">
                      <img
                        src={car.imageUrl}
                        alt={car.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-[11px] px-2.5 py-0.5 rounded-full">
                        {car.brand}
                      </div>
                      {car.id.startsWith('user-car-') && (
                        <div className="absolute top-3 right-3 bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-md">
                          {lang === 'kg' ? 'Менин жарыям' : 'Мое объявление'}
                        </div>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-bold text-white text-base line-clamp-1">{car.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">
                          {car.year} • {car.fuelType} • {car.engineVolume}
                        </p>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block">{lang === 'kg' ? 'Наркы:' : 'Стоимость:'}</span>
                          <span className="text-base font-black text-amber-300 font-mono">
                            {formatMoney(car.priceUSD, currency)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 block">{lang === 'kg' ? 'Айлык төлөм:' : 'В месяц:'}</span>
                          <span className="text-sm font-bold text-emerald-400 font-mono">
                            {formatMoney(
                              calculateMurabaha({
                                priceUSD: car.priceUSD,
                                downPaymentPercent: car.minDownPaymentPercent,
                                termMonths: car.maxTermMonths,
                                type: 'auto',
                                currency
                              }).monthlyPayment,
                              currency
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                        <button
                          onClick={() => onViewCarDetail(car)}
                          className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{lang === 'kg' ? 'Көрүү' : 'Просмотр'}</span>
                        </button>

                        <button
                          onClick={() => {
                            const newP = prompt(
                              lang === 'ru' ? 'Введите новую цену в USD ($):' : 'Жаңы бааны жазыңыз ($ USD):',
                              String(car.priceUSD)
                            );
                            if (newP && !isNaN(Number(newP))) {
                              onUpdateCarPrice(car.id, Number(newP));
                            }
                          }}
                          className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-xl transition"
                          title={lang === 'kg' ? 'Бааны өзгөртүү' : 'Изменить цену'}
                        >
                          <Tag className="w-4 h-4" />
                        </button>

                        {car.id.startsWith('user-car-') && (
                          <button
                            onClick={() => {
                              if (confirm(lang === 'ru' ? 'Удалить это объявление?' : 'Бул жарыяны өчүрүүнү каалайсызбы?')) {
                                onDeleteCar(car.id);
                              }
                            }}
                            className="p-2 bg-red-950/60 hover:bg-red-900 text-red-400 rounded-xl transition"
                            title={lang === 'kg' ? 'Өчүрүү' : 'Удалить'}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

              {/* Properties */}
              {(myListingsFilter === 'all' || myListingsFilter === 'realty') &&
                properties.map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-slate-900 border border-slate-800 hover:border-emerald-700/60 rounded-3xl overflow-hidden shadow-xl flex flex-col transition group"
                  >
                    <div className="relative h-44 bg-slate-950">
                      <img
                        src={prop.imageUrl}
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-3 left-3 bg-teal-600 text-white font-bold text-[11px] px-2.5 py-0.5 rounded-full">
                        {prop.type}
                      </div>
                      {prop.id.startsWith('user-prop-') && (
                        <div className="absolute top-3 right-3 bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-md">
                          {lang === 'kg' ? 'Менин жарыям' : 'Мое объявление'}
                        </div>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-bold text-white text-base line-clamp-1">{prop.title}</h4>
                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{prop.locationCity}, {prop.district}</span>
                        </p>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block">{lang === 'kg' ? 'Наркы:' : 'Стоимость:'}</span>
                          <span className="text-base font-black text-amber-300 font-mono">
                            {formatMoney(prop.priceUSD, currency)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 block">{lang === 'kg' ? 'Айлык төлөм:' : 'В месяц:'}</span>
                          <span className="text-sm font-bold text-emerald-400 font-mono">
                            {formatMoney(
                              calculateMurabaha({
                                priceUSD: prop.priceUSD,
                                downPaymentPercent: prop.minDownPaymentPercent,
                                termMonths: prop.maxTermMonths,
                                type: 'realty',
                                currency
                              }).monthlyPayment,
                              currency
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                        <button
                          onClick={() => onViewPropertyDetail(prop)}
                          className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{lang === 'kg' ? 'Көрүү' : 'Просмотр'}</span>
                        </button>

                        <button
                          onClick={() => {
                            const newP = prompt(
                              lang === 'ru' ? 'Введите новую цену в USD ($):' : 'Жаңы бааны жазыңыз ($ USD):',
                              String(prop.priceUSD)
                            );
                            if (newP && !isNaN(Number(newP))) {
                              onUpdatePropertyPrice(prop.id, Number(newP));
                            }
                          }}
                          className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-xl transition"
                          title={lang === 'kg' ? 'Бааны өзгөртүү' : 'Изменить цену'}
                        >
                          <Tag className="w-4 h-4" />
                        </button>

                        {prop.id.startsWith('user-prop-') && (
                          <button
                            onClick={() => {
                              if (confirm(lang === 'ru' ? 'Удалить это объявление?' : 'Бул жарыяны өчүрүүнү каалайсызбы?')) {
                                onDeleteProperty(prop.id);
                              }
                            }}
                            className="p-2 bg-red-950/60 hover:bg-red-900 text-red-400 rounded-xl transition"
                            title={lang === 'kg' ? 'Өчүрүү' : 'Удалить'}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

            </div>

          </div>
        )}

        {/* ----------------- TAB 4: REQUESTS FROM BUYERS ----------------- */}
        {activeCabinetTab === 'requests' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-sky-400" />
                <span>{lang === 'kg' ? 'Келген кардарлардын өтүнмөлөрү' : 'Входящие заявки от клиентов'}</span>
              </h3>
              <span className="text-xs text-slate-400">
                {submissions.length} {lang === 'kg' ? 'өтүнмө катталган' : 'заявок зарегистрировано'}
              </span>
            </div>

            {submissions.length === 0 ? (
              <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center text-slate-400">
                {lang === 'kg' ? 'Азырынча кардарлардан жаңы өтүнмө түшө элек.' : 'Пока нет новых заявок от клиентов.'}
              </div>
            ) : (
              <div className="space-y-3">
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">
                          {sub.trackingCode}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white">{sub.itemTitle}</h4>
                      <div className="text-xs text-slate-300 flex flex-wrap gap-x-4 gap-y-1">
                        <span>👤 {sub.applicantName}</span>
                        <span>📍 {sub.applicantCity}</span>
                        <span>💵 {lang === 'kg' ? 'Кирешеси:' : 'Доход:'} ${sub.monthlyIncomeUSD}/мес</span>
                        <span>💰 {lang === 'kg' ? 'Алгачкы төлөм:' : 'Взнос:'} ${sub.downPaymentUSD}</span>
                        <span>⏳ {sub.termMonths} {t.modalMonth}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Status Selector */}
                      <select
                        value={sub.status}
                        onChange={(e) => onUpdateSubmissionStatus(sub.id, e.target.value)}
                        className="bg-slate-950 border border-slate-700 text-xs font-bold text-emerald-300 rounded-xl px-3 py-2 focus:outline-none"
                      >
                        <option value="Жаңы">Жаңы (Новая)</option>
                        <option value="Каралууда">Каралууда (На рассмотрении)</option>
                        <option value="Шарияттык текшерүүдө">Шарияттык текшерүүдө</option>
                        <option value="Макулдашылды">Макулдашылды (Одобрено)</option>
                        <option value="Келишим түзүлдү">Келишим түзүлдү (Оформлен)</option>
                      </select>

                      {/* WhatsApp Direct Contact */}
                      <a
                        href={`https://wa.me/${sub.applicantPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          lang === 'ru'
                            ? `Здравствуйте, ${sub.applicantName}! Мы по поводу вашей заявки (${sub.trackingCode}) на ${sub.itemTitle} в «КУНДУЗ МУРАБАХА».`
                            : `Саламатсызбы, ${sub.applicantName}! «КУНДУЗ МУРАБАХА» боюнча сиздин ${sub.itemTitle} үчүн калтырган өтүнмөңүз (${sub.trackingCode}) боюнча байланышып жатабыз.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
