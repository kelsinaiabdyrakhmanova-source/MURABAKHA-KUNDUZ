import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Car, 
  Building2, 
  Calculator, 
  ArrowRight, 
  Sparkles, 
  FileCheck, 
  Coins, 
  BadgePercent, 
  Award, 
  Zap, 
  ChevronRight,
  FileText 
} from 'lucide-react';
import { CurrencyType, LanguageType } from '../types';
import { translations } from '../i18n/translations';
import { calculateMurabaha, formatMoney } from '../utils/murabahaCalculator';

interface HeroProps {
  onSelectCategory: (cat: 'auto' | 'realty') => void;
  onOpenCalculator: () => void;
  onOpenApplication: (prefillData?: any) => void;
  onOpenChatbot: () => void;
  onOpenFatwa?: () => void;
  currency: CurrencyType;
  lang: LanguageType;
  carsCount?: number;
  propertiesCount?: number;
}

export const Hero: React.FC<HeroProps> = ({
  onSelectCategory,
  onOpenCalculator,
  onOpenApplication,
  onOpenChatbot,
  currency,
  lang,
  carsCount = 8,
  propertiesCount = 6
}) => {
  const t = translations[lang];

  // Mini interactive quick estimator inside Hero
  const [quickType, setQuickType] = useState<'auto' | 'realty'>('auto');
  const [quickPrice, setQuickPrice] = useState<number>(30000);
  const [quickDownPercent, setQuickDownPercent] = useState<number>(25);
  const [quickTermMonths, setQuickTermMonths] = useState<number>(36);

  const quickResult = calculateMurabaha({
    priceUSD: quickPrice,
    downPaymentPercent: quickDownPercent,
    termMonths: quickTermMonths,
    type: quickType,
    currency
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-8 pb-16 lg:py-16 border-b border-emerald-900/40">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Hero Main Grid: Left Pitch + Right Quick Islamic Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Value Proposition & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <h1 className="leading-[1.12]">
                <span className="font-ui text-sm sm:text-base lg:text-lg font-bold uppercase tracking-[0.18em] text-emerald-400/90 block mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>{t.heroTitle1}</span>
                </span>
                <span className="font-display text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-white block bg-gradient-to-r from-white via-emerald-100 to-amber-200 bg-clip-text text-transparent drop-shadow-sm leading-snug mt-1">
                  {t.heroTitle2}
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed font-ui">
              {t.heroDescription}
            </p>

            {/* Unified Category Hub Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Auto Card */}
              <div 
                onClick={() => onSelectCategory('auto')}
                className="group relative cursor-pointer bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-emerald-500 rounded-2xl p-4 sm:p-5 shadow-xl hover:shadow-emerald-900/25 transition duration-200 flex flex-col justify-between"
                id="hero-card-auto"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition duration-200">
                      <Car className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {carsCount}+ {lang === 'kg' ? 'унаа бар' : 'авто'}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                        {t.heroAutoSub}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-3 text-lg font-display font-bold text-white group-hover:text-emerald-300 transition flex items-center gap-1.5">
                    <span>{t.heroAutoTitle}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition text-emerald-400" />
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 font-ui leading-relaxed">
                    {lang === 'kg'
                      ? 'Жаңы жана колдонулган унаалар: Toyota, Lexus, Li Auto, BYD, Hyundai. 1-5 жылга адал бөлүп төлөө.'
                      : 'Новые и с пробегом: Toyota, Lexus, Li Auto, BYD, Hyundai. Рассрочка на 1-5 лет по нормам Шариата.'}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-emerald-400 font-bold text-xs">
                  <span>{lang === 'kg' ? 'Автосалон каталогун ачуу' : 'Открыть каталог авто'}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              {/* Realty Card */}
              <div 
                onClick={() => onSelectCategory('realty')}
                className="group relative cursor-pointer bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500 rounded-2xl p-4 sm:p-5 shadow-xl hover:shadow-amber-900/25 transition duration-200 flex flex-col justify-between"
                id="hero-card-realty"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition duration-200">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-800">
                        {propertiesCount}+ {lang === 'kg' ? 'мүлк бар' : 'объектов'}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                        {t.heroRealtySub}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-3 text-lg font-display font-bold text-white group-hover:text-amber-300 transition flex items-center gap-1.5">
                    <span>{t.heroRealtyTitle}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition text-amber-400" />
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 font-ui leading-relaxed">
                    {lang === 'kg'
                      ? 'Элитка батирлер, үйлөр, коттедждер жана коммерциялык имараттар. 1-10 жылга чейин ыңгайлуу бөлүп төлөө.'
                      : 'Элитные квартиры, дома, особняки и коммерческие помещения с чистыми документами на срок до 10 лет.'}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-amber-400 font-bold text-xs">
                  <span>{lang === 'kg' ? 'Турак-жай каталогун ачуу' : 'Открыть каталог недвижимости'}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenCalculator}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-lg shadow-emerald-900/30 transition transform active:scale-95"
                id="hero-calc-cta"
              >
                <Calculator className="w-4 h-4 text-amber-300" />
                <span>{t.heroCalcBtn}</span>
              </button>

              <button
                onClick={onOpenChatbot}
                className="inline-flex items-center gap-2 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 font-semibold text-sm px-5 py-3 rounded-xl border border-emerald-700/70 shadow-md transition"
                id="hero-ai-chat-cta"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{t.heroAiBtn}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Islamic Murabaha Mini-Studio */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/95 border-2 border-emerald-700/50 rounded-3xl p-5 sm:p-6 shadow-2xl relative backdrop-blur-xl">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-700 flex items-center justify-center text-emerald-400">
                    <Zap className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.heroQuickTitle}</h4>
                    <p className="text-[10px] text-emerald-400 font-medium">{t.heroQuickBadge}</p>
                  </div>
                </div>

                {/* Category Switcher */}
                <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex">
                  <button
                    onClick={() => {
                      setQuickType('auto');
                      setQuickPrice(30000);
                      setQuickDownPercent(25);
                      setQuickTermMonths(36);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                      quickType === 'auto' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Car className="w-3 h-3" />
                    <span>{lang === 'kg' ? 'Унаа' : 'Авто'}</span>
                  </button>
                  <button
                    onClick={() => {
                      setQuickType('realty');
                      setQuickPrice(85000);
                      setQuickDownPercent(20);
                      setQuickTermMonths(60);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                      quickType === 'realty' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Building2 className="w-3 h-3" />
                    <span>{lang === 'kg' ? 'Батир' : 'Жилье'}</span>
                  </button>
                </div>
              </div>

              {/* Sliders Area */}
              <div className="space-y-4 pt-4">
                {/* Price Slider */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400 font-medium">{t.heroAssetPrice}</span>
                    <span className="text-white font-extrabold font-mono text-sm">
                      {formatMoney(quickPrice, currency)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={quickType === 'auto' ? 10000 : 35000}
                    max={quickType === 'auto' ? 120000 : 350000}
                    step={1000}
                    value={quickPrice}
                    onChange={(e) => setQuickPrice(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                {/* Downpayment Slider */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400 font-medium">
                      {t.heroDownPayment} ({quickDownPercent}%):
                    </span>
                    <span className="text-emerald-400 font-bold font-mono">
                      {formatMoney(quickResult.downPaymentAmount, currency)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={70}
                    step={5}
                    value={quickDownPercent}
                    onChange={(e) => setQuickDownPercent(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                {/* Term Selection Buttons */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400 font-medium">{t.heroTerm}</span>
                    <span className="text-amber-300 font-bold">
                      {quickTermMonths} {lang === 'kg' ? 'ай' : 'мес'} ({quickTermMonths / 12} {lang === 'kg' ? 'жыл' : 'лет'})
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(quickType === 'auto' ? [12, 24, 36, 60] : [24, 48, 60, 120]).map((m) => (
                      <button
                        key={m}
                        onClick={() => setQuickTermMonths(m)}
                        className={`py-1.5 rounded-lg text-xs font-bold transition border ${
                          quickTermMonths === m
                            ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-sm'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {m} {lang === 'kg' ? 'ай' : 'мес'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Monthly Result Showcase */}
              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-950 to-teal-950 border border-emerald-600/40 text-center space-y-1 shadow-inner">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                  {t.heroMonthlyFixed}
                </span>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight">
                  {formatMoney(quickResult.monthlyPayment, currency)}
                  <span className="text-xs text-slate-400 font-normal ml-1">{t.heroPerMonth}</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  {t.heroOpenMarkup} +{formatMoney(quickResult.totalMarkupAmount, currency)} ({quickResult.annualMarkupPercent}% {lang === 'kg' ? 'жылдык' : 'годовых'})
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenApplication({
                  category: quickType,
                  targetPriceUSD: quickPrice,
                  downPaymentUSD: quickResult.downPaymentAmount,
                  termMonths: quickTermMonths,
                  monthlyUSD: quickResult.monthlyPayment
                })}
                className="mt-4 w-full py-3 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                id="hero-quick-apply-btn"
              >
                <span>{t.heroQuickApply}</span>
                <ChevronRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
