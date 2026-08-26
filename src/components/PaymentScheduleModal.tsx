import React from 'react';
import { X, Printer, Download, CheckCircle } from 'lucide-react';
import { LanguageType, MurabahaCalculationResult } from '../types';
import { formatMoney } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';

interface PaymentScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: MurabahaCalculationResult;
  assetTitle?: string;
  categoryType: 'auto' | 'realty';
  onApplyWithSchedule: () => void;
  lang?: LanguageType;
}

export const PaymentScheduleModal: React.FC<PaymentScheduleModalProps> = ({
  isOpen,
  onClose,
  result,
  assetTitle,
  categoryType,
  onApplyWithSchedule,
  lang = 'kg'
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += lang === 'kg' 
      ? 'Айы,Төлөм күнү,Айлык төлөм,Негизги сумма,Компаниянын пайдасы,Калдык карыз\n'
      : 'Месяц,Дата платежа,Ежемесячный платеж,Основной долг,Наценка компании,Остаток долга\n';
    
    result.schedule.forEach(row => {
      csvContent += `${row.month},${row.date},${Math.round(row.paymentAmount)},${Math.round(row.principalPortion)},${Math.round(row.profitPortion)},${Math.round(row.remainingBalance)}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Kunduz_Murabaha_Schedule_${result.termMonths}m.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-slate-900 border border-emerald-800/60 text-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-800 bg-slate-950/70 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                {lang === 'kg' ? 'Мурабаха расписаниеси' : 'Расписание Мурабаха'}
              </span>
              <span className="text-xs text-slate-400">
                {categoryType === 'auto' 
                  ? (lang === 'kg' ? 'Автоунаа' : 'Автомобиль') 
                  : (lang === 'kg' ? 'Кыймылсыз мүлк' : 'Недвижимость')}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mt-1">
              {lang === 'kg' ? `Бөлүп төлөө графиги (${result.termMonths} ай)` : `График рассрочки (${result.termMonths} мес)`}
            </h3>
            {assetTitle && (
              <p className="text-xs text-emerald-400 mt-0.5">
                {lang === 'kg' ? 'Тандалган объект:' : 'Выбранный объект:'} {assetTitle}
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Summary Mini Bar */}
        <div className="bg-slate-800/70 px-6 py-3.5 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-slate-400 block">{t.calcInitialPrice}</span>
            <span className="font-bold text-white text-sm">{formatMoney(result.propertyPrice, result.currency)}</span>
          </div>
          <div>
            <span className="text-slate-400 block">{t.calcDownPaymentSummary} ({result.downPaymentPercent}%):</span>
            <span className="font-bold text-emerald-400 text-sm">{formatMoney(result.downPaymentAmount, result.currency)}</span>
          </div>
          <div>
            <span className="text-slate-400 block">{t.calcTotalMurabaha}</span>
            <span className="font-bold text-amber-300 text-sm">{formatMoney(result.totalMurabahaPrice, result.currency)}</span>
          </div>
          <div>
            <span className="text-slate-400 block">{t.calcMonthlyLabel}</span>
            <span className="font-extrabold text-emerald-300 text-sm">{formatMoney(result.monthlyPayment, result.currency)} {t.heroPerMonth}</span>
          </div>
        </div>

        {/* Shariah Note */}
        <div className="px-6 py-2 bg-emerald-950/40 border-b border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-300">
          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>
            {lang === 'kg' 
              ? 'Шарият эрежеси: Төлөм суммасы бүткүл мөөнөт ичинде туруктуу бекитилет жана эч кандай өзгөрүүгө дуушар болбойт.'
              : 'Норма Шариата: Сумма платежа фиксируется на весь срок сделки и ни при каких условиях не подлежит увеличению.'}
          </span>
        </div>

        {/* Scrollable Table */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider text-[11px] font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">{lang === 'kg' ? '№ Ай' : '№ Месяц'}</th>
                  <th className="py-3 px-4">{lang === 'kg' ? 'Төлөө датасы' : 'Дата платежа'}</th>
                  <th className="py-3 px-4">{lang === 'kg' ? 'Айлык төлөм' : 'Платеж'}</th>
                  <th className="py-3 px-4 hidden sm:table-cell">{lang === 'kg' ? 'Негизги сумма' : 'Основной долг'}</th>
                  <th className="py-3 px-4 hidden sm:table-cell">{lang === 'kg' ? 'Үстөк маржа' : 'Наценка'}</th>
                  <th className="py-3 px-4">{lang === 'kg' ? 'Калдык баланс' : 'Остаток долга'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-medium">
                {result.schedule.map((row) => (
                  <tr key={row.month} className="hover:bg-slate-800/40 transition">
                    <td className="py-3 px-4 font-bold text-slate-300">
                      {row.month}-{lang === 'kg' ? 'ай' : 'мес'}
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      {row.date}
                    </td>
                    <td className="py-3 px-4 font-bold text-emerald-400">
                      {formatMoney(row.paymentAmount, result.currency)}
                    </td>
                    <td className="py-3 px-4 text-slate-300 hidden sm:table-cell">
                      {formatMoney(row.principalPortion, result.currency)}
                    </td>
                    <td className="py-3 px-4 text-amber-300/80 hidden sm:table-cell">
                      {formatMoney(row.profitPortion, result.currency)}
                    </td>
                    <td className="py-3 px-4 text-slate-400 font-semibold">
                      {formatMoney(row.remainingBalance, result.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadCSV}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>{lang === 'kg' ? 'Excel/CSV Жүктөө' : 'Скачать Excel/CSV'}</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
            >
              <Printer className="w-4 h-4 text-slate-300" />
              <span>{lang === 'kg' ? 'Басып чыгаруу' : 'Печать'}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-xs font-medium"
            >
              {lang === 'kg' ? 'Жабуу' : 'Закрыть'}
            </button>
            <button
              onClick={() => {
                onClose();
                onApplyWithSchedule();
              }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-950/60 transition"
            >
              <CheckCircle className="w-4 h-4 text-amber-300" />
              <span>{lang === 'kg' ? 'Бул график менен өтүнмө берүү' : 'Подать заявку по графику'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
