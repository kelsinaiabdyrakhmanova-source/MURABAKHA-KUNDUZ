import React from 'react';
import { 
  ShieldCheck, 
  X, 
  Award, 
  CheckCircle2, 
  Scale, 
  Printer,
  Users
} from 'lucide-react';
import { LanguageType } from '../types';
import { translations } from '../i18n/translations';

interface ShariahFatwaModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: LanguageType;
}

export const ShariahFatwaModal: React.FC<ShariahFatwaModalProps> = ({ 
  isOpen, 
  onClose,
  lang = 'kg' 
}) => {
  const t = translations[lang];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-emerald-700/60 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl text-white">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border-b border-emerald-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-900/60 border border-emerald-500/50 flex items-center justify-center text-emerald-400 shadow-md">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {t.fatwaModalTitle}
                </h3>
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {lang === 'kg' ? 'Адал Соода' : 'Халал Торговля'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {t.fatwaModalSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-slate-950/70">
          
          {/* Certificate Banner */}
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border-2 border-amber-500/30 text-center shadow-xl">
            <div className="absolute top-4 right-4 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              {t.fatwaCertBadge}
            </div>

            <div className="max-w-2xl mx-auto space-y-3 pt-2">
              <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                {t.fatwaBismillah}
              </p>
              <h4 className="text-xl sm:text-2xl font-serif font-bold text-amber-200">
                {t.fatwaCertHeading}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.fatwaCertDesc}
              </p>
            </div>
          </div>

          {/* 4 Core Pillars */}
          <div className="space-y-3">
            <h5 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Scale className="w-4 h-4 text-emerald-400" />
              {t.fatwa4PillarsTitle}
            </h5>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{t.fatwaPillar1Title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.fatwaPillar1Desc}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{t.fatwaPillar2Title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.fatwaPillar2Desc}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{t.fatwaPillar3Title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.fatwaPillar3Desc}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{t.fatwaPillar4Title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.fatwaPillar4Desc}
                </p>
              </div>
            </div>
          </div>

          {/* Shariah Board Scholars Info */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h5 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              {t.fatwaBoardTitle}
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-700 flex items-center justify-center text-emerald-300 font-bold text-xs">
                  {lang === 'kg' ? 'ШК' : 'ШС'}
                </div>
                <div>
                  <h6 className="text-xs font-bold text-white">{t.fatwaExpertBoard}</h6>
                  <p className="text-[11px] text-emerald-400">{t.fatwaExpertSub}</p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {t.fatwaExpertAudit}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-950 border border-amber-700 flex items-center justify-center text-amber-300 font-bold text-xs">
                  {lang === 'kg' ? 'ЮК' : 'ЮО'}
                </div>
                <div>
                  <h6 className="text-xs font-bold text-white">{t.fatwaLegalBoard}</h6>
                  <p className="text-[11px] text-amber-400">{t.fatwaLegalSub}</p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {t.fatwaLegalAudit}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t.fatwaCertNumber}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.fatwaPrintBtn}</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg transition"
            >
              {t.fatwaUnderstandBtn}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
