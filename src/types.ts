export type CategoryType = 'all' | 'auto' | 'realty';
export type CurrencyType = 'USD' | 'KGS';
export type LanguageType = 'kg' | 'ru';

export interface CarItem {
  id: string;
  title: string;
  titleRu?: string;
  brand: string;
  model: string;
  year: number;
  priceUSD: number;
  bodyType: 'Седан' | 'Кроссовер' | 'SUV' | 'Хэтчбек' | 'Электромобиль' | 'Минивэн';
  fuelType: 'Бензин' | 'Дизель' | 'Гибрид' | 'Электр';
  engineVolume: string;
  transmission: 'Автомат' | 'Механика' | 'Вариатор' | 'Редуктор';
  mileage: number; // km
  condition: 'Жаңы (0 км)' | 'Минген (Идеалдуу)' | 'Минген (Жакшы)';
  color: string;
  location: string;
  locationRu?: string;
  imageUrl: string;
  gallery: string[];
  featured?: boolean;
  minDownPaymentPercent: number; // e.g. 25
  maxTermMonths: number; // e.g. 60
  description: string;
  descriptionRu?: string;
  features: string[];
  featuresRu?: string[];
  specs: {
    drive: 'Толук (4WD/AWD)' | 'Алдыңкы (FWD)' | 'Арткы (RWD)';
    powerHp: number;
    vinChecked: boolean;
    technicalStatus: string;
    shariahApproved: boolean;
  };
}

export interface PropertyItem {
  id: string;
  title: string;
  titleRu?: string;
  type: 'Батир (Квартира)' | 'Үй / Коттедж' | 'Таунхаус' | 'Коммерциялык' | 'Жер тилкеси';
  typeRu?: string;
  rooms: number;
  areaSqM: number;
  floor?: number;
  totalFloors?: number;
  priceUSD: number;
  locationCity: string;
  locationCityRu?: string;
  district: string;
  districtRu?: string;
  address: string;
  addressRu?: string;
  stateOfRepair: 'ПСО (Өз алдынча бүтүрүү)' | 'Евроремонт' | 'Жаңы ремонт' | 'Премиум дизайн';
  stateOfRepairRu?: string;
  developer?: string;
  yearBuilt: number;
  documents: string[]; // e.g., 'Кызыл китеп', 'Техпаспорт', 'ДДУ'
  documentsRu?: string[];
  imageUrl: string;
  gallery: string[];
  featured?: boolean;
  minDownPaymentPercent: number; // e.g. 20
  maxTermMonths: number; // e.g. 120 (10 years)
  description: string;
  descriptionRu?: string;
  features: string[];
  featuresRu?: string[];
  installmentOptions: {
    availableWithoutBank: boolean;
    fixedMarkupAnnualPercent: number;
  };
}

export interface MurabahaCalculationResult {
  propertyPrice: number;
  downPaymentPercent: number;
  downPaymentAmount: number;
  financedAmount: number;
  termMonths: number;
  annualMarkupPercent: number;
  totalMarkupAmount: number;
  totalMurabahaPrice: number;
  monthlyPayment: number;
  currency: CurrencyType;
  schedule: ScheduleRow[];
}

export interface ScheduleRow {
  month: number;
  date: string;
  paymentAmount: number;
  principalPortion: number;
  profitPortion: number;
  remainingBalance: number;
}

export interface ApplicationSubmission {
  id: string;
  trackingCode: string;
  createdAt: string;
  category: 'auto' | 'realty' | 'custom';
  itemId?: string;
  itemTitle: string;
  applicantName: string;
  applicantPhone: string;
  applicantEmail?: string;
  applicantCity: string;
  employmentType: string;
  monthlyIncomeUSD: number;
  targetPriceUSD: number;
  downPaymentUSD: number;
  termMonths: number;
  customItemLinkOrDetails?: string;
  status: 'Жаңы' | 'Каралууда' | 'Шарияттык текшерүүдө' | 'Макулдашылды' | 'Келишим түзүлдү' | string;
  notes?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  questionRu?: string;
  answer: string;
  answerRu?: string;
  category: 'murabaha' | 'auto' | 'realty' | 'shariah';
}
