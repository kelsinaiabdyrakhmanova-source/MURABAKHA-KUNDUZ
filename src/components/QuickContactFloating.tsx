import React, { useState } from 'react';
import { MessageCircle, Phone, X, Sparkles, Bot, Headphones, HelpCircle, ChevronRight, MessageSquareText } from 'lucide-react';
import { LanguageType } from '../types';

interface QuickContactFloatingProps {
  onOpenChatbot: () => void;
  lang?: LanguageType;
}

export const QuickContactFloating: React.FC<QuickContactFloatingProps> = ({ 
  onOpenChatbot,
  lang = 'kg'
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsApp = (phone: string = '996220438900') => {
    const text = lang === 'kg' 
      ? 'Ассалому%20алейкум!%20Кундуз%20Мурабаха%20боюнча%20кеңеш%20алайын%20дедим%20эле.'
      : 'Ассаляму%20алейкум!%20Хотел%20бы%20получить%20консультацию%20по%20Кундуз%20Мурабаха.';
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Expanded Quick Support Menu */}
      {isOpen && (
        <div className="bg-slate-900/98 backdrop-blur-xl border border-emerald-500/40 rounded-3xl p-4 sm:p-5 shadow-2xl space-y-3.5 w-[330px] sm:w-[360px] text-white animate-in fade-in slide-in-from-bottom-4 duration-200 ring-1 ring-emerald-400/20">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-900/40 border border-emerald-400/30">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-ui flex items-center gap-1.5">
                  <span>{lang === 'kg' ? 'Колдоо кызматы' : 'Служба поддержки'}</span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    24/7
                  </span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  {lang === 'kg' ? 'Кундуз Мурабаха онлайн кеңешчи' : 'Онлайн-консультация Кундуз Мурабаха'}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition border border-slate-700"
              aria-label="Жабуу"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-ui">
            {lang === 'kg' 
              ? 'Каалаган ыңгайлуу ыкманы тандап, Мурабаха шарттары, унаа жана турак-жай боюнча суроо бериңиз:' 
              : 'Выберите удобный способ связи, чтобы задать вопросы по условиям Мурабаха, авто и недвижимости:'}
          </p>

          <div className="space-y-2">
            {/* AI Chatbot Button (Highlight) */}
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenChatbot();
              }}
              className="w-full group text-left p-3 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/50 transition-all border border-emerald-400/40 relative overflow-hidden"
              id="open-ai-chat-btn"
            >
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-amber-300 border border-white/20">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold font-ui flex items-center gap-1.5">
                      <span>{lang === 'kg' ? '🤖 24/7 AI-Кеңешчи Чат-бот' : '🤖 24/7 AI-Консультант Чат-бот'}</span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
                    </div>
                    <p className="text-[11px] text-emerald-100/90 mt-0.5">
                      {lang === 'kg' ? 'Шарият жана бөлүп төлөөгө заматта жооп' : 'Мгновенные ответы по шариату и расчету'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/70 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>

            {/* WhatsApp */}
            <button
              onClick={() => handleWhatsApp('996220438900')}
              className="w-full flex items-center justify-between p-2.5 bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 font-semibold text-xs rounded-2xl border border-slate-700/80 hover:border-emerald-500/50 transition group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-white font-ui">WhatsApp чат</div>
                  <div className="text-[11px] text-slate-400">+996 220 438 900</div>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                {lang === 'kg' ? 'Жазуу' : 'Написать'}
              </span>
            </button>

            {/* Phone Call 1 */}
            <a
              href="tel:+996220438900"
              className="w-full flex items-center justify-between p-2.5 bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 font-semibold text-xs rounded-2xl border border-slate-700/80 hover:border-slate-600 transition"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-white font-ui">{lang === 'kg' ? 'Ош кеңсеси (Чалуу)' : 'Офис Ош (Звонок)'}</div>
                  <div className="text-[11px] text-slate-400">+996 220 438 900</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-300 font-medium bg-slate-700/70 px-2 py-0.5 rounded-full">
                {lang === 'kg' ? 'Чалуу' : 'Позвонить'}
              </span>
            </a>

            {/* Phone Call 2 */}
            <a
              href="tel:+996225422881"
              className="w-full flex items-center justify-between p-2.5 bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 font-semibold text-xs rounded-2xl border border-slate-700/80 hover:border-slate-600 transition"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-white font-ui">{lang === 'kg' ? 'Кошумча линия' : 'Дополнительная линия'}</div>
                  <div className="text-[11px] text-slate-400">+996 225 422 881</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-300 font-medium bg-slate-700/70 px-2 py-0.5 rounded-full">
                {lang === 'kg' ? 'Чалуу' : 'Позвонить'}
              </span>
            </a>
          </div>

          <div className="pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 flex items-center justify-between">
            <span>г. Ош, ул. Смутту / Кокум-бий 102</span>
            <span className="text-emerald-400 font-medium">09:00 — 23:00</span>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        className="h-14 px-4 sm:px-5 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 text-white flex items-center gap-2.5 shadow-2xl shadow-emerald-950/60 hover:scale-105 active:scale-95 transition duration-200 border-2 border-emerald-400/50 relative group cursor-pointer"
        id="floating-contact-btn"
        aria-label={lang === 'kg' ? 'Колдоо кызматы жана 24/7 Чат-бот' : 'Служба поддержки и 24/7 Чат-бот'}
        title={lang === 'kg' ? 'Колдоо кызматы жана 24/7 Чат-бот' : 'Служба поддержки и 24/7 Чат-бот'}
      >
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-25"></span>
        
        <div className="relative flex items-center justify-center">
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <>
              <Bot className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-200" />
              <span className="w-2.5 h-2.5 bg-amber-400 border-2 border-slate-900 rounded-full absolute -top-1 -right-1 animate-pulse"></span>
            </>
          )}
        </div>

        <div className="flex flex-col items-start text-left leading-tight pr-1 sm:hidden">
          <span className="text-[11px] font-bold text-white font-ui">
            {lang === 'kg' ? 'Колдоо' : 'Поддержка'}
          </span>
          <span className="text-[9px] text-emerald-100 flex items-center gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-300"></span>
            24/7
          </span>
        </div>

        <span className="hidden sm:inline-block text-xs font-bold text-white font-ui tracking-wide">
          {isOpen 
            ? (lang === 'kg' ? 'Жабуу' : 'Закрыть') 
            : (lang === 'kg' ? 'Колдоо кызматы 24/7' : 'Поддержка 24/7')}
        </span>
      </button>
    </div>
  );
};

