import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { LanguageType } from '../types';
import { FAQ_DATA } from '../data/faqData';
import { translations } from '../i18n/translations';

interface FaqSectionProps {
  lang?: LanguageType;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang = 'kg' }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'shariah' | 'auto' | 'realty' | 'murabaha'>('all');
  const t = translations[lang];

  const filteredFaqs = FAQ_DATA.filter(
    item => selectedCategory === 'all' || item.category === selectedCategory
  );

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq-section" className="py-16 bg-slate-900 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span>{t.faqBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            {t.faqTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            {t.faqSubtitle}
          </p>

          {/* Category tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-950 text-slate-400 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {t.faqTabAll}
            </button>
            <button
              onClick={() => setSelectedCategory('shariah')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                selectedCategory === 'shariah'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-950 text-slate-400 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {t.faqTabShariah}
            </button>
            <button
              onClick={() => setSelectedCategory('auto')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                selectedCategory === 'auto'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-950 text-slate-400 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {t.faqTabAuto}
            </button>
            <button
              onClick={() => setSelectedCategory('realty')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                selectedCategory === 'realty'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-950 text-slate-400 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {t.faqTabRealty}
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            const question = lang === 'ru' && faq.questionRu ? faq.questionRu : faq.question;
            const answer = lang === 'ru' && faq.answerRu ? faq.answerRu : faq.answer;

            return (
              <div
                key={faq.id}
                className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-emerald-300 transition focus:outline-none"
                >
                  <span>{question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-900 pt-3 animate-in fade-in duration-200">
                    {answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
