import React, { useState } from 'react';
import { 
  X, 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import { ApplicationSubmission, CurrencyType, LanguageType } from '../types';
import { formatMoney } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';

interface ApplicationTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  submissions: ApplicationSubmission[];
  currency: CurrencyType;
  lang?: LanguageType;
}

export const ApplicationTrackerModal: React.FC<ApplicationTrackerModalProps> = ({
  isOpen,
  onClose,
  submissions,
  currency,
  lang = 'kg'
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundApp, setFoundApp] = useState<ApplicationSubmission | null>(null);
  const t = translations[lang];

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;

    const trimmed = searchCode.trim().toLowerCase();
    const match = submissions.find(
      s => s.trackingCode.toLowerCase() === trimmed || s.applicantPhone.includes(trimmed)
    );

    setFoundApp(match || null);
    setSearched(true);
  };

  const getStatusBadge = (status: ApplicationSubmission['status']) => {
    switch (status) {
      case 'Макулдашылды':
      case 'Келишим түзүлдү':
        return (
          <span className="bg-emerald-950 text-emerald-300 border border-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {lang === 'kg' ? status : (status === 'Макулдашылды' ? 'Согласовано' : 'Договор заключен')}
          </span>
        );
      case 'Шарияттык текшерүүдө':
        return (
          <span className="bg-amber-950 text-amber-300 border border-amber-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            {lang === 'kg' ? status : 'Шариатская проверка'}
          </span>
        );
      case 'Каралууда':
        return (
          <span className="bg-blue-950 text-blue-300 border border-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {lang === 'kg' ? status : 'На рассмотрении'}
          </span>
        );
      default:
        return (
          <span className="bg-slate-800 text-slate-300 border border-slate-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {lang === 'kg' ? 'Жаңы өтүнмө' : 'Новая заявка'}
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="bg-slate-900 border border-emerald-800/60 text-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-950 text-amber-400 border border-amber-800">
              <Clock className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">{t.trackerTitle}</h3>
              <p className="text-xs text-slate-400">{t.trackerSubtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.trackerPlaceholder}
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition flex items-center gap-1"
            >
              <span>{t.trackerCheckBtn}</span>
            </button>
          </form>

          {/* Results */}
          {searched && (
            <div>
              {foundApp ? (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[11px] text-slate-400 block font-mono">
                        {lang === 'kg' ? 'Коду' : 'Код'}: {foundApp.trackingCode}
                      </span>
                      <h4 className="font-bold text-base text-white">{foundApp.itemTitle}</h4>
                    </div>
                    {getStatusBadge(foundApp.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block">{t.trackerApplicant}:</span>
                      <span className="font-semibold text-white">{foundApp.applicantName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{t.trackerCity}:</span>
                      <span className="font-semibold text-white">{foundApp.applicantCity}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{t.trackerPrice}:</span>
                      <span className="font-semibold text-emerald-400">{formatMoney(foundApp.targetPriceUSD, currency)}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{t.trackerDownPayment}:</span>
                      <span className="font-semibold text-amber-400">{formatMoney(foundApp.downPaymentUSD, currency)}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{t.trackerTerm}:</span>
                      <span className="font-semibold text-white">
                        {foundApp.termMonths / 12} {lang === 'kg' ? 'жыл' : 'лет'} ({foundApp.termMonths} {lang === 'kg' ? 'ай' : 'мес'})
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{t.trackerDate}:</span>
                      <span className="font-semibold text-slate-300">
                        {new Date(foundApp.createdAt).toLocaleDateString(lang === 'kg' ? 'ky-KG' : 'ru-RU')}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">{t.trackerOperator}:</span>
                    <a href="tel:+996555123456" className="text-emerald-400 font-bold hover:underline">
                      +996 (555) 12-34-56
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 bg-slate-950 rounded-2xl border border-slate-800 p-4">
                  <AlertCircle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-white">{t.trackerNotFound}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {t.trackerNotFoundDesc}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Recent Submissions List if available */}
          {!searched && submissions.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs text-slate-400 font-semibold block">{t.trackerRecentApps}:</span>
              <div className="space-y-2">
                {submissions.slice(0, 3).map((sub) => (
                  <div
                    key={sub.id}
                    onClick={() => {
                      setFoundApp(sub);
                      setSearched(true);
                      setSearchCode(sub.trackingCode);
                    }}
                    className="p-3 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded-xl cursor-pointer flex items-center justify-between transition"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-amber-400">{sub.trackingCode}</span>
                      <p className="text-xs font-bold text-white">{sub.itemTitle}</p>
                    </div>
                    {getStatusBadge(sub.status)}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
