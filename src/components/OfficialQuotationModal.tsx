import React from 'react';
import { 
  FileCheck, 
  X, 
  Printer, 
  ShieldCheck, 
  Building2, 
  Car
} from 'lucide-react';
import { CurrencyType, LanguageType, MurabahaCalculationResult } from '../types';
import { formatMoney } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';

interface OfficialQuotationModalProps {
  isOpen: boolean;
  onClose: () => void;
  calcData: MurabahaCalculationResult | null;
  itemName?: string;
  category?: 'auto' | 'realty' | 'custom';
  currency: CurrencyType;
  onApplyNow: () => void;
  lang?: LanguageType;
}

export const OfficialQuotationModal: React.FC<OfficialQuotationModalProps> = ({
  isOpen,
  onClose,
  calcData,
  itemName,
  category = 'auto',
  currency,
  onApplyNow,
  lang = 'kg'
}) => {
  if (!isOpen || !calcData) return null;
  const t = translations[lang];

  const quoteNumber = `KM-QT-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
  const dateToday = new Date().toLocaleDateString(lang === 'kg' ? 'ky-KG' : 'ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const validUntilDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString(lang === 'kg' ? 'ky-KG' : 'ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-emerald-600/60 rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl text-white">
        
        {/* Top Control Bar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm text-white">
              {lang === 'kg' ? 'Расмий Мурабаха Коммерциялык Сунушу' : 'Официальное Коммерческое Предложение Мурабаха'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'kg' ? 'Басып чыгаруу' : 'Печать'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 bg-white text-slate-900 print:bg-white print:text-black">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-emerald-700">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-600"></span>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
                  КУНДУЗ МУРАБАХА
                </h2>
              </div>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                {lang === 'kg' ? 'Ислам каржылоо, автосалон жана кыймылсыз мүлк борбору' : 'Центр исламского финансирования, автосалон и недвижимость'}
              </p>
              <p className="text-[11px] text-slate-500">
                г. Ош, ул. Смутту / Кокум-бий 102 | Тел: +996 220 438 900
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-block bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold px-2.5 py-1 rounded-md">
                0% РИБА / {lang === 'kg' ? 'МУРАБАХА КЕЛИШИМИ' : 'ДОГОВОР МУРАБАХА'}
              </span>
              <p className="text-xs font-mono font-bold text-slate-800 mt-1">Документ No: {quoteNumber}</p>
              <p className="text-[11px] text-slate-500">
                {lang === 'kg' ? `Күнү: ${dateToday} (Жарактуулук: ${validUntilDate})` : `Дата: ${dateToday} (Действительно до: ${validUntilDate})`}
              </p>
            </div>
          </div>

          {/* Subject Asset */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              {lang === 'kg' ? 'Каржылоо предмети (Мүлк)' : 'Предмет финансирования (Имущество)'}
            </h4>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {category === 'auto' ? (
                  <Car className="w-5 h-5 text-emerald-700" />
                ) : (
                  <Building2 className="w-5 h-5 text-emerald-700" />
                )}
                <span className="font-bold text-base text-slate-900">
                  {itemName || (category === 'auto' 
                    ? (lang === 'kg' ? 'Тандалган автоунаа' : 'Выбранный автомобиль')
                    : (lang === 'kg' ? 'Тандалган кыймылсыз мүлк' : 'Выбранная недвижимость'))}
                </span>
              </div>
              <span className="text-sm font-extrabold text-slate-900">
                {lang === 'kg' ? 'Баштапкы наркы:' : 'Исходная стоимость:'} {formatMoney(calcData.propertyPrice, currency)}
              </span>
            </div>
          </div>

          {/* Murabaha Financial Breakdown Table */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {lang === 'kg' ? 'Мурабаха каржылоо шарттары' : 'Условия финансирования Мурабаха'}
            </h4>
            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3">{lang === 'kg' ? 'Көрсөткүч' : 'Показатель'}</th>
                    <th className="p-3 text-right">{lang === 'kg' ? 'Сумма / Мааниси' : 'Сумма / Значение'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  <tr>
                    <td className="p-3 font-medium">{lang === 'kg' ? 'Мүлктүн сатып алуу наркы (Өз баасы)' : 'Закупочная стоимость имущества (Себестоимость)'}</td>
                    <td className="p-3 text-right font-bold">{formatMoney(calcData.propertyPrice, currency)}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">{lang === 'kg' ? `Алгачкы төлөм (${calcData.downPaymentPercent}%)` : `Первоначальный взнос (${calcData.downPaymentPercent}%)`}</td>
                    <td className="p-3 text-right font-bold text-emerald-700">{formatMoney(calcData.downPaymentAmount, currency)}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">{lang === 'kg' ? 'Каржылануучу сумма (Бөлүп төлөөгө калган сумма)' : 'Финансируемая сумма (Остаток к рассрочке)'}</td>
                    <td className="p-3 text-right font-bold">{formatMoney(calcData.financedAmount, currency)}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">{lang === 'kg' ? 'Бөлүп төлөө мөөнөтү' : 'Срок рассрочки'}</td>
                    <td className="p-3 text-right font-bold">
                      {calcData.termMonths} {lang === 'kg' ? 'ай' : 'мес'} ({calcData.termMonths / 12} {lang === 'kg' ? 'жыл' : 'лет'})
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">{lang === 'kg' ? 'Компаниянын бекитилген үстөк маржасы (Ачык үстөк)' : 'Фиксированная наценка компании (Открытая маржа)'}</td>
                    <td className="p-3 text-right font-bold text-amber-700">+{formatMoney(calcData.totalMarkupAmount, currency)} ({calcData.annualMarkupPercent}% {lang === 'kg' ? 'жылдык' : 'годовых'})</td>
                  </tr>
                  <tr className="bg-emerald-50">
                    <td className="p-3 font-bold text-slate-900 text-sm">{lang === 'kg' ? 'Ай сайын төлөнүүчү туруктуу төлөм' : 'Фиксированный ежемесячный платеж'}</td>
                    <td className="p-3 text-right font-black text-emerald-800 text-base">{formatMoney(calcData.monthlyPayment, currency)} {t.heroPerMonth}</td>
                  </tr>
                  <tr className="bg-slate-100 font-black text-slate-900">
                    <td className="p-3">{lang === 'kg' ? 'Мурабаха боюнча толук бекитилген баасы' : 'Итоговая фиксированная стоимость по Мурабаха'}</td>
                    <td className="p-3 text-right">{formatMoney(calcData.totalMurabahaPrice, currency)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Shariah Guarantees Box */}
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5 text-slate-800 text-[11px] leading-relaxed">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>{lang === 'kg' ? 'Шарияттык кепилдиктер жана шарттар:' : 'Шариатские гарантии и условия:'}</span>
            </div>
            <ul className="list-disc list-inside space-y-0.5 text-slate-700">
              <li>
                {lang === 'kg' 
                  ? '0% Риба (Сүткорлуксуз). Баа келишим түзүлгөндөн кийин эч качан көбөйтүлбөйт.'
                  : '0% Риба (Без ростовщичества). Цена фиксируется в договоре и никогда не повышается.'}
              </li>
              <li>
                {lang === 'kg'
                  ? 'Төлөм кечиктирилген учурда компания пайдасына эч кандай айып (штраф/пеня) алынбайт.'
                  : 'В случае задержки оплаты никакие штрафы или пени в пользу компании не взимаются.'}
              </li>
              <li>
                {lang === 'kg'
                  ? 'Мүлк «Кундуз Мурабаха» тарабынан накталай толук сатып алынып, кардарга сатылат.'
                  : 'Имущество выкупается «Кундуз Мурабаха» в полную собственность и затем продается клиенту в рассрочку.'}
              </li>
            </ul>
          </div>

          {/* Signatures & Stamp block */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <div>
              <p className="font-bold text-slate-900">«КУНДУЗ МУРАБАХА»</p>
              <p className="text-[10px]">{lang === 'kg' ? 'Шарияттык каржылоо бөлүмү' : 'Отдел исламского финансирования'}</p>
              <div className="w-24 h-10 border-b border-dashed border-slate-400 mt-2"></div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-600 flex items-center justify-center text-[9px] font-bold text-emerald-800 mx-auto">
                МУРАБАХА<br/>{lang === 'kg' ? 'МӨӨРҮ' : 'ПЕЧАТЬ'}
              </div>
            </div>

            <div className="text-right">
              <p className="font-bold text-slate-900">{lang === 'kg' ? 'Кардар' : 'Клиент'}</p>
              <p className="text-[10px]">{lang === 'kg' ? 'Тааныштым жана макулмун' : 'Ознакомлен(а) и согласен(на)'}</p>
              <div className="w-24 h-10 border-b border-dashed border-slate-400 mt-2 ml-auto"></div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            {lang === 'kg' ? 'Бул сунуш расмий өтүнмө менен бекитилет.' : 'Данное предложение утверждается официальной онлайн-заявкой.'}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition"
            >
              {lang === 'kg' ? 'Жабуу' : 'Закрыть'}
            </button>
            <button
              onClick={() => {
                onClose();
                onApplyNow();
              }}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg transition flex items-center gap-1.5"
            >
              <span>{lang === 'kg' ? 'Ушул шарттар менен өтүнмө берүү' : 'Подать заявку по этим условиям'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
