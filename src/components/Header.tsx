import React, { useState } from 'react';
import { 
  Building2, 
  Car, 
  Calculator, 
  BookOpenCheck, 
  Phone, 
  FileText, 
  Clock, 
  Menu, 
  X,
  Sparkles,
  ShieldCheck,
  Award,
  Layers,
  Globe
} from 'lucide-react';
import { CurrencyType, LanguageType } from '../types';
import { translations } from '../i18n/translations';

interface HeaderProps {
  activeTab: 'all' | 'auto' | 'realty' | 'calculator' | 'custom' | 'faq' | 'cabinet';
  setActiveTab: (tab: 'all' | 'auto' | 'realty' | 'calculator' | 'custom' | 'faq' | 'cabinet') => void;
  currency: CurrencyType;
  setCurrency: (c: CurrencyType) => void;
  lang: LanguageType;
  setLang: (l: LanguageType) => void;
  onOpenApplication: (prefillData?: any) => void;
  onOpenTracker: () => void;
  onOpenChatbot: () => void;
  onOpenFatwa: () => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  lang,
  setLang,
  onOpenApplication,
  onOpenTracker,
  onOpenChatbot,
  onOpenFatwa,
  savedCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang];

  const handleNavClick = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-lg border-b border-emerald-800/40 text-white shadow-2xl">
      {/* Top micro-bar for FX Rate & Hotlines */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-950 to-emerald-950 border-b border-emerald-900/40 text-xs py-1.5 px-4 text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          <div className="flex items-center gap-3">
            {/* Official NBKR Rate Badge */}
            <div className="inline-flex items-center gap-1.5 bg-emerald-950/80 border border-emerald-700/60 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono">{t.fxRateText}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 text-xs">
            
            {/* Language Switcher in Microbar */}
            <div className="flex items-center bg-slate-900/90 rounded-lg p-0.5 border border-emerald-800/40">
              <button
                onClick={() => setLang('kg')}
                className={`px-2 py-0.5 text-[11px] font-bold rounded transition flex items-center gap-1 ${
                  lang === 'kg'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Кыргыз тили"
              >
                <span>🇰🇬</span>
                <span>KG</span>
              </button>
              <button
                onClick={() => setLang('ru')}
                className={`px-2 py-0.5 text-[11px] font-bold rounded transition flex items-center gap-1 ${
                  lang === 'ru'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Русский язык"
              >
                <span>🇷🇺</span>
                <span>RU</span>
              </button>
            </div>

            <span className="text-slate-700 hidden sm:inline">|</span>

            <button 
              onClick={onOpenTracker}
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium transition"
              id="header-tracker-btn"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{t.trackApplication}</span>
            </button>

            <span className="text-slate-700 hidden sm:inline">|</span>

            <a 
              href="tel:+996220438900" 
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-400 font-semibold transition"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+996 220 438 900</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('all')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
            id="brand-logo"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-teal-500 border border-emerald-400/50 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-200">
              <div className="relative flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white absolute -translate-x-1.5 -translate-y-1" />
                <Car className="w-5 h-5 text-amber-300 absolute translate-x-1.5 translate-y-1" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-emerald-300 transition">
                  {t.brandName}
                </span>
                <span className="text-xl sm:text-2xl font-serif font-bold text-amber-400">
                  {t.brandSuffix}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-400 tracking-wider font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => handleNavClick('all')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'all' 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t.navAll}</span>
            </button>

            <button
              onClick={() => handleNavClick('auto')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'auto' 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>{t.navAuto}</span>
            </button>

            <button
              onClick={() => handleNavClick('realty')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'realty' 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.navRealty}</span>
            </button>

            <button
              onClick={() => handleNavClick('calculator')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'calculator' 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.navCalc}</span>
            </button>

            <button
              onClick={() => handleNavClick('custom')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'custom' 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.navCustom}</span>
            </button>

            <button
              onClick={() => handleNavClick('cabinet')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'cabinet' 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-amber-300 hover:text-white hover:bg-slate-800'
              }`}
              id="nav-cabinet-btn"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.navCabinet}</span>
            </button>

            <button
              onClick={onOpenChatbot}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-700/60 shadow-sm transition"
              id="nav-ai-bot-btn"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{t.navAiBot}</span>
            </button>
          </nav>

          {/* Right Action: Language + Currency + Post Ad + Application CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Post Ad CTA */}
            <button
              onClick={() => handleNavClick('cabinet')}
              className="hidden lg:inline-flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold text-xs px-3 py-2 rounded-xl transition duration-200"
              id="header-post-ad-btn"
            >
              <span>+</span>
              <span>{t.navPostAd}</span>
            </button>
            
            {/* Language Switcher in Main Bar */}
            <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 flex items-center">
              <button
                onClick={() => setLang('kg')}
                className={`px-2 py-1 rounded-lg text-xs font-bold transition ${
                  lang === 'kg'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Кыргызча"
              >
                КЫР
              </button>
              <button
                onClick={() => setLang('ru')}
                className={`px-2 py-1 rounded-lg text-xs font-bold transition ${
                  lang === 'ru'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Русский"
              >
                РУС
              </button>
            </div>

            {/* Currency Switcher */}
            <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 flex items-center">
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  currency === 'USD'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="АКШ доллары / Доллар США"
              >
                USD ($)
              </button>
              <button
                onClick={() => setCurrency('KGS')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  currency === 'KGS'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Кыргыз сому / Кыргызский сом"
              >
                KGS (сом)
              </button>
            </div>

            {/* Quick Online Application CTA */}
            <button
              onClick={() => onOpenApplication()}
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition duration-200 transform hover:-translate-y-0.5"
              id="header-apply-cta"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{t.onlineApplyBtn}</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition"
              aria-label="Меню"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-950 border-b border-slate-800 px-4 py-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          
          {/* Mobile Language & Currency toggles */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-850">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'kg' ? 'Тил:' : 'Язык:'}</span>
              </span>
              <div className="bg-slate-900 p-0.5 rounded-lg border border-slate-800 flex">
                <button
                  onClick={() => setLang('kg')}
                  className={`px-3 py-1 rounded text-xs font-bold ${lang === 'kg' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                >
                  Кыргызча
                </button>
                <button
                  onClick={() => setLang('ru')}
                  className={`px-3 py-1 rounded text-xs font-bold ${lang === 'ru' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                >
                  Русский
                </button>
              </div>
            </div>

            <div className="bg-slate-900 p-0.5 rounded-lg border border-slate-800 flex">
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded text-xs font-bold ${currency === 'USD' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                USD ($)
              </button>
              <button
                onClick={() => setCurrency('KGS')}
                className={`px-2.5 py-1 rounded text-xs font-bold ${currency === 'KGS' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                KGS (сом)
              </button>
            </div>
          </div>

          {/* Mobile NBKR Rate Banner */}
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-950/60 border border-emerald-800/50 text-xs">
            <span className="text-emerald-400 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'kg' ? 'Расмий курс:' : 'Официальный курс:'}</span>
            </span>
            <span className="font-mono text-white font-bold">{t.fxRateText}</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleNavClick('all')}
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left transition ${
                activeTab === 'all' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{t.navAll}</span>
            </button>

            <button
              onClick={() => handleNavClick('auto')}
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left transition ${
                activeTab === 'auto' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300'
              }`}
            >
              <Car className="w-4 h-4 text-amber-400" />
              <span>{t.navAuto}</span>
            </button>

            <button
              onClick={() => handleNavClick('realty')}
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left transition ${
                activeTab === 'realty' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300'
              }`}
            >
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>{t.navRealty}</span>
            </button>

            <button
              onClick={() => handleNavClick('calculator')}
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left transition ${
                activeTab === 'calculator' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300'
              }`}
            >
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>{t.navCalc}</span>
            </button>

            <button
              onClick={() => handleNavClick('custom')}
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left transition ${
                activeTab === 'custom' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.navCustom}</span>
            </button>

            <button
              onClick={() => handleNavClick('cabinet')}
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left transition ${
                activeTab === 'cabinet' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-amber-300 border border-amber-500/40'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>{t.navCabinet}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChatbot();
              }}
              className="flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-left bg-emerald-950 text-emerald-300 border border-emerald-700/80"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{t.navAiBot}</span>
            </button>
          </div>

          <div className="pt-3 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApplication();
              }}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-sm rounded-xl text-center shadow-lg"
            >
              {t.onlineApplyBtn}
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracker();
              }}
              className="w-full py-2.5 bg-slate-900 border border-slate-800 text-amber-300 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{t.trackApplication}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
