import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Car, 
  CheckCircle2, 
  MapPin, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { CarItem, CurrencyType, LanguageType } from '../types';
import { calculateMurabaha, formatMoney } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';
import { PaymentScheduleModal } from './PaymentScheduleModal';

interface CarDetailModalProps {
  car: CarItem | null;
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyType;
  lang?: LanguageType;
  onApplyForCar: (car: CarItem) => void;
}

export const CarDetailModal: React.FC<CarDetailModalProps> = ({
  car,
  isOpen,
  onClose,
  currency,
  lang = 'kg',
  onApplyForCar
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [downPercent, setDownPercent] = useState<number>(25);
  const [termMonths, setTermMonths] = useState<number>(36);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);
  const t = translations[lang];

  if (!isOpen || !car) return null;

  const images = car.gallery && car.gallery.length > 0 ? car.gallery : [car.imageUrl];
  const carTitle = lang === 'ru' && car.titleRu ? car.titleRu : car.title;
  const carDesc = lang === 'ru' && car.descriptionRu ? car.descriptionRu : car.description;
  const carFeatures = lang === 'ru' && car.featuresRu ? car.featuresRu : car.features;
  const carColor = lang === 'ru' && car.colorRu ? car.colorRu : car.color;
  const carCondition = lang === 'ru' && car.conditionRu ? car.conditionRu : car.condition;
  const carLocation = lang === 'ru' && car.locationRu ? car.locationRu : car.location;

  const calcResult = calculateMurabaha({
    priceUSD: car.priceUSD,
    downPaymentPercent: downPercent,
    termMonths: termMonths,
    type: 'auto',
    currency
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="bg-slate-900 border border-emerald-800/60 text-white rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {lang === 'kg' ? 'Шарияттык текшерилген' : 'Проверено по Шариату'}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {lang === 'kg' ? 'VIN таза • 0% Риба' : 'Чистая история VIN • 0% Риба'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Photos & Title */}
          <div>
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 h-64 sm:h-80 border border-slate-800">
              <img
                src={images[activeImageIndex] || car.imageUrl}
                alt={carTitle}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-900 transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-900 transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-semibold border border-slate-800 text-slate-300">
                {carCondition} • {car.year} {lang === 'kg' ? 'жыл' : 'г.'}
              </div>
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="flex gap-2 mt-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition ${
                      activeImageIndex === i ? 'border-emerald-400' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Key Price */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-2xl font-bold text-white">{carTitle}</h2>
              <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{carLocation}</span>
                <span>•</span>
                <span>{lang === 'kg' ? 'Түсү:' : 'Цвет:'} {carColor}</span>
              </div>
            </div>

            <div className="bg-slate-950 px-5 py-3 rounded-2xl border border-slate-800 text-right sm:text-right">
              <span className="text-xs text-slate-400 block font-normal">{t.carsCashPrice}:</span>
              <span className="text-2xl font-extrabold text-emerald-400">
                {formatMoney(car.priceUSD, currency)}
              </span>
            </div>
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Жылы жана Кузову:' : 'Год и Кузов:'}</span>
              <span className="font-bold text-slate-200 text-sm">{car.year} • {car.bodyType}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Кыймылдаткыч / Май:' : 'Двигатель / Топливо:'}</span>
              <span className="font-bold text-slate-200 text-sm">{car.engineVolume} • {car.fuelType}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Пробеги (Жүрүшү):' : 'Пробег:'}</span>
              <span className="font-bold text-slate-200 text-sm">
                {car.mileage === 0 ? (lang === 'kg' ? '0 км (Жаңы)' : '0 км (Новый)') : `${new Intl.NumberFormat('ru-RU').format(car.mileage)} км`}
              </span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Трансмиссия / Дөңгөлөк:' : 'КПП / Привод:'}</span>
              <span className="font-bold text-slate-200 text-sm">{car.transmission} • {car.specs.drive}</span>
            </div>
          </div>

          {/* Description & Features */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white">{lang === 'kg' ? 'Унаа жөнүндө толук маалымат:' : 'Подробное описание автомобиля:'}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              {carDesc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {carFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Murabaha Calculation Box */}
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40 border border-emerald-600/40 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {lang === 'kg' ? 'Мурабаха шартында бөлүп төлөө' : 'Рассрочка на условиях Мурабаха'}
                </span>
                <h4 className="text-lg font-bold text-white">
                  {lang === 'kg' ? 'Бул унаа үчүн жеке төлөм эсеби' : 'Индивидуальный расчет для данного авто'}
                </h4>
              </div>
              <span className="text-xs bg-emerald-900/60 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-700">
                0% Риба
              </span>
            </div>

            {/* Sliders for down payment and term */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">{t.heroDownPayment}:</span>
                  <span className="font-bold text-amber-300">{downPercent}% ({formatMoney(calcResult.downPaymentAmount, currency)})</span>
                </div>
                <input
                  type="range"
                  min={car.minDownPaymentPercent || 20}
                  max={70}
                  step={5}
                  value={downPercent}
                  onChange={(e) => setDownPercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">{t.heroTerm}:</span>
                  <span className="font-bold text-emerald-300">
                    {termMonths / 12} {lang === 'kg' ? 'жыл' : 'лет'} ({termMonths} {lang === 'kg' ? 'ай' : 'мес'})
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={car.maxTermMonths || 60}
                  step={12}
                  value={termMonths}
                  onChange={(e) => setTermMonths(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </div>

            {/* Calculated Monthly Box */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-emerald-950/80 border border-emerald-600/50">
              <div>
                <span className="text-xs text-emerald-300 block">{t.heroMonthlyFixed}:</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  {formatMoney(calcResult.monthlyPayment, currency)} <span className="text-sm font-normal text-emerald-400">{t.heroPerMonth}</span>
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  {t.calcTotalMurabaha}: {formatMoney(calcResult.totalMurabahaPrice, currency)} • {lang === 'kg' ? 'Штрафсыз' : 'Без штрафов'}
                </span>
              </div>

              <button
                onClick={() => setShowSchedule(true)}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-emerald-300 border border-emerald-800 transition"
              >
                {t.calcScheduleBtn} ({termMonths} {lang === 'kg' ? 'ай' : 'мес'})
              </button>
            </div>
          </div>

        </div>

        {/* Footer CTAs */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            {lang === 'kg' ? 'Каалаган убакта эксперттен кеңеш алыңыз:' : 'Консультация эксперта по исламским финансам:'} <a href="tel:+996555123456" className="text-emerald-400 font-bold">+996 (555) 12-34-56</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white text-xs font-medium"
            >
              {lang === 'kg' ? 'Жабуу' : 'Закрыть'}
            </button>

            <button
              onClick={() => {
                onClose();
                onApplyForCar(car);
              }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition"
              id="car-modal-apply-btn"
            >
              <Car className="w-4 h-4" />
              <span>{lang === 'kg' ? 'Мурабахага өтүнмө берүү' : 'Подать заявку по Мурабаха'}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Schedule Viewer */}
      <PaymentScheduleModal
        isOpen={showSchedule}
        onClose={() => setShowSchedule(false)}
        result={calcResult}
        assetTitle={carTitle}
        categoryType="auto"
        lang={lang}
        onApplyWithSchedule={() => {
          setShowSchedule(false);
          onClose();
          onApplyForCar(car);
        }}
      />
    </div>
  );
};
