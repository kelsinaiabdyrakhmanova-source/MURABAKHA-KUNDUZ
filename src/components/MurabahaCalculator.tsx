import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Car, 
  Building2, 
  Calendar, 
  CheckCircle2, 
  FileCheck, 
  Scale, 
  ShieldCheck, 
  Award, 
  Wallet, 
  XCircle, 
  AlertCircle 
} from 'lucide-react';
import { CurrencyType, LanguageType, MurabahaCalculationResult } from '../types';
import { calculateMurabaha, formatMoney } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';
import { PaymentScheduleModal } from './PaymentScheduleModal';
import { OfficialQuotationModal } from './OfficialQuotationModal';

interface MurabahaCalculatorProps {
  currency: CurrencyType;
  lang: LanguageType;
  onApplyWithData: (calcData: {
    category: 'auto' | 'realty';
    priceUSD: number;
    downPaymentUSD: number;
    termMonths: number;
    monthlyUSD: number;
  }) => void;
}

export const MurabahaCalculator: React.FC<MurabahaCalculatorProps> = ({
  currency,
  lang,
  onApplyWithData
}) => {
  const t = translations[lang];
  const [activeStudioTab, setActiveStudioTab] = useState<'calculator' | 'comparison' | 'scoring'>('calculator');
  const [activeType, setActiveType] = useState<'auto' | 'realty'>('auto');
  
  // Default values depending on type
  const [autoPrice, setAutoPrice] = useState<number>(30000);
  const [autoDownPercent, setAutoDownPercent] = useState<number>(25);
  const [autoTermMonths, setAutoTermMonths] = useState<number>(36);

  const [realtyPrice, setRealtyPrice] = useState<number>(85000);
  const [realtyDownPercent, setRealtyDownPercent] = useState<number>(20);
  const [realtyTermMonths, setRealtyTermMonths] = useState<number>(60);

  // Modals
  const [isScheduleOpen, setIsScheduleOpen] = useState<boolean>(false);
  const [isQuotationOpen, setIsQuotationOpen] = useState<boolean>(false);

  // Scoring Tab State
  const [monthlyIncomeUSD, setMonthlyIncomeUSD] = useState<number>(1500);
  const [monthlyExpensesUSD, setMonthlyExpensesUSD] = useState<number>(500);

  // Active inputs
  const currentPrice = activeType === 'auto' ? autoPrice : realtyPrice;
  const currentDownPercent = activeType === 'auto' ? autoDownPercent : realtyDownPercent;
  const currentTermMonths = activeType === 'auto' ? autoTermMonths : realtyTermMonths;

  const setCurrentPrice = (val: number) => {
    if (activeType === 'auto') setAutoPrice(val);
    else setRealtyPrice(val);
  };

  const setCurrentDownPercent = (val: number) => {
    if (activeType === 'auto') setAutoDownPercent(val);
    else setRealtyDownPercent(val);
  };

  const setCurrentTermMonths = (val: number) => {
    if (activeType === 'auto') setAutoTermMonths(val);
    else setRealtyTermMonths(val);
  };

  // Calculate result memoized
  const calculationResult: MurabahaCalculationResult = useMemo(() => {
    return calculateMurabaha({
      priceUSD: currentPrice,
      downPaymentPercent: currentDownPercent,
      termMonths: currentTermMonths,
      type: activeType,
      currency
    });
  }, [currentPrice, currentDownPercent, currentTermMonths, activeType, currency]);

  // Scoring calculation
  const netIncome = Math.max(0, monthlyIncomeUSD - monthlyExpensesUSD);
  const maxSafeMonthlyPayment = netIncome * 0.5; // 50% DTI (Debt-to-income ratio)
  const isAffordable = calculationResult.monthlyPayment <= maxSafeMonthlyPayment;

  // Term options
  const autoTermOptions = [
    { months: 12, label: lang === 'kg' ? '1 жыл (12 ай)' : '1 год (12 мес)' },
    { months: 24, label: lang === 'kg' ? '2 жыл (24 ай)' : '2 года (24 мес)' },
    { months: 36, label: lang === 'kg' ? '3 жыл (36 ай)' : '3 года (36 мес)' },
    { months: 48, label: lang === 'kg' ? '4 жыл (48 ай)' : '4 года (48 мес)' },
    { months: 60, label: lang === 'kg' ? '5 жыл (60 ай)' : '5 лет (60 мес)' }
  ];

  const realtyTermOptions = [
    { months: 24, label: lang === 'kg' ? '2 жыл (24 ай)' : '2 года (24 мес)' },
    { months: 36, label: lang === 'kg' ? '3 жыл (36 ай)' : '3 года (36 мес)' },
    { months: 60, label: lang === 'kg' ? '5 жыл (60 ай)' : '5 лет (60 мес)' },
    { months: 84, label: lang === 'kg' ? '7 жыл (84 ай)' : '7 лет (84 мес)' },
    { months: 120, label: lang === 'kg' ? '10 жыл (120 ай)' : '10 лет (120 мес)' }
  ];

  const currentTermOptions = activeType === 'auto' ? autoTermOptions : realtyTermOptions;

  const handleApply = () => {
    onApplyWithData({
      category: activeType,
      priceUSD: calculationResult.propertyPrice,
      downPaymentUSD: calculationResult.downPaymentAmount,
      termMonths: calculationResult.termMonths,
      monthlyUSD: calculationResult.monthlyPayment
    });
  };

  // Conventional Bank Loan rough comparison for illustration
  const bankInterestRateAnnual = activeType === 'auto' ? 24 : 18; // Common bank car / mortgage APR in KGS/USD
  const bankMonthlyRate = bankInterestRateAnnual / 100 / 12;
  const bankMonthlyPayment = calculationResult.financedAmount > 0 
    ? (calculationResult.financedAmount * (bankMonthlyRate * Math.pow(1 + bankMonthlyRate, calculationResult.termMonths))) / (Math.pow(1 + bankMonthlyRate, calculationResult.termMonths) - 1)
    : 0;

  return (
    <section id="calculator-section" className="py-12 sm:py-16 bg-slate-900 text-white relative">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator className="w-4 h-4 text-amber-400" />
            <span className="font-ui">{t.calcStudioTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
            {t.calcStudioHead}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 font-ui">
            {t.calcStudioSub}
          </p>
        </div>

        {/* Studio Sub-Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-950 p-1.5 rounded-2xl border border-slate-800 flex flex-wrap gap-1">
            <button
              onClick={() => setActiveStudioTab('calculator')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeStudioTab === 'calculator'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>{t.calcTab1}</span>
            </button>

            <button
              onClick={() => setActiveStudioTab('comparison')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeStudioTab === 'comparison'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Scale className="w-4 h-4 text-amber-400" />
              <span>{t.calcTab2}</span>
            </button>

            <button
              onClick={() => setActiveStudioTab('scoring')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeStudioTab === 'scoring'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Wallet className="w-4 h-4 text-emerald-400" />
              <span>{t.calcTab3}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: MAIN CALCULATOR */}
        {activeStudioTab === 'calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Form Controls */}
            <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              
              {/* Category Switcher */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {t.calcTypeSelect}
                </span>
                <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 flex">
                  <button
                    onClick={() => setActiveType('auto')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
                      activeType === 'auto'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Car className="w-4 h-4" />
                    <span>{t.calcTypeAuto}</span>
                  </button>
                  <button
                    onClick={() => setActiveType('realty')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
                      activeType === 'realty'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>{t.calcTypeRealty}</span>
                  </button>
                </div>
              </div>

              {/* Price Slider & Presets */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">
                    {t.calcPriceLabel}
                  </label>
                  <div className="text-right">
                    <span className="text-lg sm:text-xl font-extrabold text-white font-mono block">
                      {formatMoney(currentPrice, currency)}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono">
                      {currency === 'USD' ? `≈ ${(currentPrice * 87.45).toLocaleString('ru-RU')} сом (НБКР: 87.45)` : `≈ $${currentPrice.toLocaleString()} (НБКР)`}
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  min={activeType === 'auto' ? 8000 : 30000}
                  max={activeType === 'auto' ? 150000 : 400000}
                  step={activeType === 'auto' ? 1000 : 5000}
                  value={currentPrice}
                  onChange={(e) => setCurrentPrice(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />

                {/* Price quick preset chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(activeType === 'auto' 
                    ? [15000, 25000, 35000, 55000, 75000] 
                    : [50000, 75000, 100000, 150000, 220000]
                  ).map((p) => (
                    <button
                      key={p}
                      onClick={() => setCurrentPrice(p)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border transition ${
                        currentPrice === p
                          ? 'bg-emerald-950 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {formatMoney(p, currency)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Downpayment Slider */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">
                    {t.calcDownPaymentLabel}
                  </label>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 mr-2">({currentDownPercent}%)</span>
                    <span className="text-base sm:text-lg font-bold text-emerald-400 font-mono">
                      {formatMoney(calculationResult.downPaymentAmount, currency)}
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  min={20}
                  max={70}
                  step={5}
                  value={currentDownPercent}
                  onChange={(e) => setCurrentDownPercent(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />

                {/* Percent quick presets */}
                <div className="flex gap-2 pt-1">
                  {[20, 30, 40, 50, 60].map((pct) => (
                    <button
                      key={pct}
                      onClick={() => setCurrentDownPercent(pct)}
                      className={`flex-1 py-1 rounded-lg text-xs font-bold border transition ${
                        currentDownPercent === pct
                          ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Term Selection */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">
                    {t.calcTermLabel}
                  </label>
                  <span className="text-sm font-bold text-amber-300 font-mono">
                    {currentTermMonths} {lang === 'kg' ? 'ай' : 'мес'} ({currentTermMonths / 12} {lang === 'kg' ? 'жыл' : 'лет'})
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {currentTermOptions.map((opt) => (
                    <button
                      key={opt.months}
                      onClick={() => setCurrentTermMonths(opt.months)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition text-center ${
                        currentTermMonths === opt.months
                          ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-md'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Visual Amortization Progress Bar */}
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    {lang === 'kg' ? `Алгачкы төлөм (${currentDownPercent}%)` : `Первоначальный взнос (${currentDownPercent}%)`}
                  </span>
                  <span className="text-teal-300 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                    {lang === 'kg' ? `Негизги сумма (${100 - currentDownPercent}%)` : `Основной долг (${100 - currentDownPercent}%)`}
                  </span>
                  <span className="text-amber-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    {lang === 'kg' ? 'Ачык маржа' : 'Наценка'}
                  </span>
                </div>

                <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden flex">
                  <div 
                    style={{ width: `${(calculationResult.downPaymentAmount / calculationResult.totalMurabahaPrice) * 100}%` }}
                    className="bg-emerald-500 h-full"
                    title={lang === 'kg' ? 'Алгачкы төлөм' : 'Первоначальный взнос'}
                  />
                  <div 
                    style={{ width: `${(calculationResult.financedAmount / calculationResult.totalMurabahaPrice) * 100}%` }}
                    className="bg-teal-600 h-full"
                    title={lang === 'kg' ? 'Негизги сумма' : 'Основной долг'}
                  />
                  <div 
                    style={{ width: `${(calculationResult.totalMarkupAmount / calculationResult.totalMurabahaPrice) * 100}%` }}
                    className="bg-amber-500 h-full"
                    title={lang === 'kg' ? 'Адал үстөк маржасы' : 'Наценка Мурабаха'}
                  />
                </div>
              </div>

            </div>

            {/* Right Column: Financial Results & Action Sheet */}
            <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-2 border-emerald-600/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    {lang === 'kg' ? 'Мурабаха Шарият Шарты' : 'Шариатские условия Мурабаха'}
                  </span>
                  <h3 className="text-lg font-black text-white">
                    {t.calcResultTitle}
                  </h3>
                </div>
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs px-2.5 py-1 rounded-full font-bold">
                  0% Риба
                </span>
              </div>

              {/* Big Monthly Output Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/50 text-center space-y-1 shadow-inner">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  {t.calcMonthlyLabel}
                </span>
                <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight">
                  {formatMoney(calculationResult.monthlyPayment, currency)}
                </div>
                <p className="text-xs text-slate-400">
                  {calculationResult.termMonths} {t.calcFixedNotice}
                </p>
              </div>

              {/* Breakdown List */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">{t.calcInitialPrice}</span>
                  <span className="font-bold text-white font-mono">
                    {formatMoney(calculationResult.propertyPrice, currency)}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">{t.calcDownPaymentSummary} ({calculationResult.downPaymentPercent}%):</span>
                  <span className="font-bold text-emerald-400 font-mono">
                    {formatMoney(calculationResult.downPaymentAmount, currency)}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">{t.calcFinancedAmount}</span>
                  <span className="font-bold text-white font-mono">
                    {formatMoney(calculationResult.financedAmount, currency)}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">
                    {t.calcMarkupAmount} ({calculationResult.annualMarkupPercent}% {lang === 'kg' ? 'жылдык' : 'годовых'}):
                  </span>
                  <span className="font-bold text-amber-400 font-mono">
                    +{formatMoney(calculationResult.totalMarkupAmount, currency)}
                  </span>
                </div>

                <div className="flex justify-between py-2.5 bg-slate-900 px-3 rounded-xl">
                  <span className="font-bold text-white">{t.calcTotalMurabaha}</span>
                  <span className="font-extrabold text-white font-mono text-sm">
                    {formatMoney(calculationResult.totalMurabahaPrice, currency)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={handleApply}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                  id="calc-submit-application-btn"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>{t.calcApplyWithTerms}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setIsScheduleOpen(true)}
                    className="py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t.calcScheduleBtn}</span>
                  </button>

                  <button
                    onClick={() => setIsQuotationOpen(true)}
                    className="py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold rounded-xl border border-amber-500/30 transition flex items-center justify-center gap-1.5"
                  >
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t.calcQuotationBtn}</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: MURABAHA VS BANK LOAN COMPARATOR */}
        {activeStudioTab === 'comparison' && (
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {t.compHead}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                {t.compSub} {formatMoney(currentPrice, currency)} ({currentTermMonths} {lang === 'kg' ? 'айга' : 'месяцев'}).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              
              {/* Islamic Murabaha Column */}
              <div className="p-6 rounded-3xl bg-gradient-to-b from-emerald-950/60 via-slate-900 to-slate-950 border-2 border-emerald-500/60 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-emerald-800/40">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    <div>
                      <h4 className="font-extrabold text-base text-white">{t.compMurabahaTitle}</h4>
                      <p className="text-[11px] text-emerald-400">{t.compMurabahaSub}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-emerald-950 text-emerald-300 border border-emerald-700 px-2.5 py-1 rounded-full font-bold">
                    0% Риба
                  </span>
                </div>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-medium">{t.compMurabahaMonthly}</span>
                    <p className="text-xl font-extrabold text-emerald-400">
                      {formatMoney(calculationResult.monthlyPayment, currency)} {t.heroPerMonth}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{t.compMurabahaP1}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{t.compMurabahaP2}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{t.compMurabahaP3}</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={handleApply}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition"
                >
                  {t.compChooseMurabaha}
                </button>
              </div>

              {/* Conventional Bank Loan Column */}
              <div className="p-6 rounded-3xl bg-slate-900 border border-red-900/50 space-y-4 shadow-xl opacity-90">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-6 h-6 text-red-400" />
                    <div>
                      <h4 className="font-extrabold text-base text-white">{t.compBankTitle}</h4>
                      <p className="text-[11px] text-red-400">{t.compBankSub}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-red-950 text-red-300 border border-red-800 px-2.5 py-1 rounded-full font-bold">
                    ~{bankInterestRateAnnual}% {lang === 'kg' ? 'Пайыз' : 'Процент'}
                  </span>
                </div>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="text-slate-400 font-medium">{t.compBankMonthly}</span>
                    <p className="text-xl font-extrabold text-red-300">
                      {formatMoney(bankMonthlyPayment, currency)} {t.heroPerMonth}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>{t.compBankP1}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>{t.compBankP2}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>{t.compBankP3}</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: 1-MINUTE SHARIAH SCORING & LIMIT PRE-CHECK */}
        {activeStudioTab === 'scoring' && (
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {t.scoringHead}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                {t.scoringSub}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 items-center">
              
              {/* Income inputs */}
              <div className="space-y-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.scoringIncomeLabel}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={monthlyIncomeUSD}
                      onChange={(e) => setMonthlyIncomeUSD(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-white font-mono focus:border-emerald-500 outline-none"
                    />
                    <span className="text-xs font-bold text-slate-400 font-mono">$ USD</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.scoringExpensesLabel}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={monthlyExpensesUSD}
                      onChange={(e) => setMonthlyExpensesUSD(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-white font-mono focus:border-emerald-500 outline-none"
                    />
                    <span className="text-xs font-bold text-slate-400 font-mono">$ USD</span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-1">
                  <span className="font-bold text-emerald-400">{t.scoringNetLabel}</span>
                  <p className="text-base font-extrabold text-white font-mono">
                    {formatMoney(netIncome, currency)} {t.heroPerMonth}
                  </p>
                </div>
              </div>

              {/* Scoring Outcome Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-emerald-500/50 space-y-4 text-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {t.scoringMaxSafeLabel}
                </span>
                
                <div className="text-3xl font-black text-emerald-400 font-mono">
                  {formatMoney(maxSafeMonthlyPayment, currency)}
                  <span className="text-xs text-slate-400 font-normal ml-1">/ {lang === 'kg' ? 'айга чейин' : 'в месяц максимум'}</span>
                </div>

                <div className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${
                  isAffordable 
                    ? 'bg-emerald-950/80 border-emerald-600 text-emerald-300' 
                    : 'bg-amber-950/80 border-amber-600 text-amber-300'
                }`}>
                  {isAffordable ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>{t.scoringSuccessMsg}</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-amber-400" />
                      <span>{t.scoringWarningMsg}</span>
                    </>
                  )}
                </div>

                <button
                  onClick={handleApply}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition"
                >
                  {t.scoringApplyBtn}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Payment Schedule Modal */}
      <PaymentScheduleModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        result={calculationResult}
        categoryType={activeType}
        onApplyWithSchedule={handleApply}
        lang={lang}
      />

      {/* Official Shariah Quotation Sheet */}
      <OfficialQuotationModal
        isOpen={isQuotationOpen}
        onClose={() => setIsQuotationOpen(false)}
        calcData={calculationResult}
        category={activeType}
        currency={currency}
        onApplyNow={handleApply}
        lang={lang}
      />

    </section>
  );
};
