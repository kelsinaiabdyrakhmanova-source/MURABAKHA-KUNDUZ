import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Building2, 
  MapPin, 
  CheckCircle2, 
  FileCheck, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';
import { PropertyItem, CurrencyType, LanguageType } from '../types';
import { calculateMurabaha, formatMoney } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';
import { PaymentScheduleModal } from './PaymentScheduleModal';

interface PropertyDetailModalProps {
  property: PropertyItem | null;
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyType;
  lang?: LanguageType;
  onApplyForProperty: (prop: PropertyItem) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  isOpen,
  onClose,
  currency,
  lang = 'kg',
  onApplyForProperty
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [downPercent, setDownPercent] = useState<number>(20);
  const [termMonths, setTermMonths] = useState<number>(60);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);
  const t = translations[lang];

  if (!isOpen || !property) return null;

  const images = property.gallery && property.gallery.length > 0 ? property.gallery : [property.imageUrl];
  const propTitle = lang === 'ru' && property.titleRu ? property.titleRu : property.title;
  const propDesc = lang === 'ru' && property.descriptionRu ? property.descriptionRu : property.description;
  const propFeatures = lang === 'ru' && property.featuresRu ? property.featuresRu : property.features;
  const propType = lang === 'ru' && property.typeRu ? property.typeRu : property.type;
  const propStateOfRepair = lang === 'ru' && property.stateOfRepairRu ? property.stateOfRepairRu : property.stateOfRepair;
  const propDistrict = lang === 'ru' && property.districtRu ? property.districtRu : property.district;
  const propAddress = lang === 'ru' && property.addressRu ? property.addressRu : property.address;
  const propDocs = lang === 'ru' && property.documentsRu ? property.documentsRu : property.documents;

  const calcResult = calculateMurabaha({
    priceUSD: property.priceUSD,
    downPaymentPercent: downPercent,
    termMonths: termMonths,
    type: 'realty',
    customAnnualMarkupPercent: property.installmentOptions.fixedMarkupAnnualPercent,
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
              {lang === 'kg' ? 'Шарияттык & Юридикалык таза' : 'Шариатская и юридическая чистота'}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {propType} • 0% Риба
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
          
          {/* Main Gallery */}
          <div>
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 h-64 sm:h-80 border border-slate-800">
              <img
                src={images[activeImageIndex] || property.imageUrl}
                alt={propTitle}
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
                {property.locationCity} • {propDistrict}
              </div>
            </div>

            {/* Thumbnails */}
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
              <h2 className="text-2xl font-bold text-white">{propTitle}</h2>
              <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{propAddress} ({property.locationCity})</span>
              </div>
            </div>

            <div className="bg-slate-950 px-5 py-3 rounded-2xl border border-slate-800 text-right sm:text-right">
              <span className="text-xs text-slate-400 block font-normal">{t.carsCashPrice}:</span>
              <span className="text-2xl font-extrabold text-amber-400">
                {formatMoney(property.priceUSD, currency)}
              </span>
            </div>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Аянты:' : 'Площадь:'}</span>
              <span className="font-bold text-slate-200 text-sm">
                {property.areaSqM} м² ({property.rooms} {lang === 'kg' ? 'бөлмө' : 'комн.'})
              </span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Кабаты / Кабаттуулугу:' : 'Этаж / Этажность:'}</span>
              <span className="font-bold text-slate-200 text-sm">
                {property.floor 
                  ? (lang === 'kg' ? `${property.floor} / ${property.totalFloors} кабат` : `${property.floor} / ${property.totalFloors} этаж`) 
                  : (lang === 'kg' ? 'Өзүнчө коттедж' : 'Отдельный коттедж')}
              </span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Ремонту:' : 'Ремонт:'}</span>
              <span className="font-bold text-slate-200 text-sm">{propStateOfRepair}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">{lang === 'kg' ? 'Салынган жылы:' : 'Год постройки:'}</span>
              <span className="font-bold text-slate-200 text-sm">{property.yearBuilt} {lang === 'kg' ? 'жыл' : 'г.'}</span>
            </div>
          </div>

          {/* Legal Documents */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <FileCheck className="w-4 h-4" />
              {lang === 'kg' ? 'Юридикалык документтердин абалы:' : 'Юридические документы:'}
            </h4>
            <div className="flex flex-wrap gap-2">
              {propDocs.map((doc, idx) => (
                <span key={idx} className="bg-slate-900 border border-slate-700 text-slate-200 text-xs px-3 py-1 rounded-lg flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {doc}
                </span>
              ))}
            </div>
          </div>

          {/* Description & Features */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white">{lang === 'kg' ? 'Объект жөнүндө толук маалымат:' : 'Подробное описание объекта:'}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              {propDesc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {propFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Murabaha Calculation for Real Estate */}
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/30 border border-amber-500/40 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {lang === 'kg' ? 'Мурабаха шартында бөлүп төлөө (1-10 жыл)' : 'Рассрочка на условиях Мурабаха (1-10 лет)'}
                </span>
                <h4 className="text-lg font-bold text-white">
                  {lang === 'kg' ? 'Бул мүлк үчүн жеке төлөм эсеби' : 'Индивидуальный расчет для объекта'}
                </h4>
              </div>
              <span className="text-xs bg-amber-950 text-amber-300 px-2.5 py-1 rounded-full border border-amber-800">
                {lang === 'kg' ? `Жылдык ${property.installmentOptions.fixedMarkupAnnualPercent}% үстөк` : `${property.installmentOptions.fixedMarkupAnnualPercent}% годовая наценка`}
              </span>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">{t.heroDownPayment}:</span>
                  <span className="font-bold text-amber-300">{downPercent}% ({formatMoney(calcResult.downPaymentAmount, currency)})</span>
                </div>
                <input
                  type="range"
                  min={property.minDownPaymentPercent || 20}
                  max={60}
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
                  min={24}
                  max={property.maxTermMonths || 120}
                  step={12}
                  value={termMonths}
                  onChange={(e) => setTermMonths(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </div>

            {/* Calculated Monthly Box */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-amber-950/50 border border-amber-600/40">
              <div>
                <span className="text-xs text-amber-300 block">{t.heroMonthlyFixed}:</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  {formatMoney(calcResult.monthlyPayment, currency)} <span className="text-sm font-normal text-amber-400">{t.heroPerMonth}</span>
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  {t.calcTotalMurabaha}: {formatMoney(calcResult.totalMurabahaPrice, currency)}
                </span>
              </div>

              <button
                onClick={() => setShowSchedule(true)}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-amber-300 border border-amber-800 transition"
              >
                {t.calcScheduleBtn} ({termMonths} {lang === 'kg' ? 'ай' : 'мес'})
              </button>
            </div>
          </div>

        </div>

        {/* Footer CTAs */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            {lang === 'kg' ? 'Мүлктү көрүүгө жазылуу же суроолор:' : 'Запись на просмотр или консультация:'} <a href="tel:+996555123456" className="text-amber-400 font-bold">+996 (555) 12-34-56</a>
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
                onApplyForProperty(property);
              }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition"
              id="property-modal-apply-btn"
            >
              <Building2 className="w-4 h-4" />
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
        assetTitle={propTitle}
        categoryType="realty"
        lang={lang}
        onApplyWithSchedule={() => {
          setShowSchedule(false);
          onClose();
          onApplyForProperty(property);
        }}
      />
    </div>
  );
};
