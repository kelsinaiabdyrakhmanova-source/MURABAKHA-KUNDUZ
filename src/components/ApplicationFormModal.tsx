import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle, 
  Send, 
  FileText, 
  Building, 
  Car, 
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ApplicationSubmission, CurrencyType, LanguageType } from '../types';
import { translations } from '../i18n/translations';

interface ApplicationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyType;
  lang?: LanguageType;
  prefillData?: {
    category?: 'auto' | 'realty' | 'custom';
    itemId?: string;
    itemTitle?: string;
    priceUSD?: number;
    downPaymentUSD?: number;
    termMonths?: number;
  };
  onSubmitApplication: (submission: ApplicationSubmission) => void;
}

export const ApplicationFormModal: React.FC<ApplicationFormModalProps> = ({
  isOpen,
  onClose,
  currency,
  lang = 'kg',
  prefillData,
  onSubmitApplication
}) => {
  const [category, setCategory] = useState<'auto' | 'realty'>('auto');
  const [itemTitle, setItemTitle] = useState('');
  const [targetPriceUSD, setTargetPriceUSD] = useState<number>(30000);
  const [downPaymentUSD, setDownPaymentUSD] = useState<number>(7500);
  const [termMonths, setTermMonths] = useState<number>(36);

  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantCity, setApplicantCity] = useState('Ош');
  const [employmentType, setEmploymentType] = useState<ApplicationSubmission['employmentType']>('Жеке ишкер (ИП/Патент)');
  const [monthlyIncomeUSD, setMonthlyIncomeUSD] = useState<number>(800);
  const [notes, setNotes] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const t = translations[lang];

  useEffect(() => {
    if (prefillData) {
      if (prefillData.category && prefillData.category !== 'custom') {
        setCategory(prefillData.category);
      }
      if (prefillData.itemTitle) setItemTitle(prefillData.itemTitle);
      if (prefillData.priceUSD) setTargetPriceUSD(prefillData.priceUSD);
      if (prefillData.downPaymentUSD) setDownPaymentUSD(prefillData.downPaymentUSD);
      if (prefillData.termMonths) setTermMonths(prefillData.termMonths);
    }
  }, [prefillData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone) return;

    const code = `KM-${category === 'auto' ? 'AUT' : 'REA'}-${Math.floor(100000 + Math.random() * 900000)}`;

    const submission: ApplicationSubmission = {
      id: `sub-${Date.now()}`,
      trackingCode: code,
      createdAt: new Date().toISOString(),
      category,
      itemId: prefillData?.itemId,
      itemTitle: itemTitle || (category === 'auto' ? (lang === 'kg' ? 'Автоунаа тандоо' : 'Выбор автомобиля') : (lang === 'kg' ? 'Кыймылсыз мүлк тандоо' : 'Выбор недвижимости')),
      applicantName,
      applicantPhone,
      applicantCity,
      employmentType,
      monthlyIncomeUSD,
      targetPriceUSD,
      downPaymentUSD,
      termMonths,
      notes,
      status: 'Жаңы'
    };

    onSubmitApplication(submission);
    setTrackingCode(code);
    setSubmitted(true);

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    } catch (err) {}
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      lang === 'kg'
        ? `Ассалому алейкум! «Кундуз Мурабаха» боюнча өтүнмө бердим.\nКод: ${trackingCode}\nАты-жөнүм: ${applicantName}\nТелефон: ${applicantPhone}\nМүлк: ${itemTitle || (category === 'auto' ? 'Автоунаа' : 'Кыймылсыз мүлк')}`
        : `Ассаляму алейкум! Подал заявку в «Кундуз Мурабаха».\nКод: ${trackingCode}\nФИО: ${applicantName}\nТелефон: ${applicantPhone}\nОбъект: ${itemTitle || (category === 'auto' ? 'Автомобиль' : 'Недвижимость')}`
    );
    window.open(`https://wa.me/996555123456?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="bg-slate-900 border border-emerald-800/60 text-white rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">{t.appModalTitle}</h3>
              <p className="text-xs text-slate-400">{t.appModalSubtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-extrabold text-white">{t.appModalSuccessTitle}</h4>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                {t.appModalTrackingCode}: <br />
                <span className="inline-block mt-2 font-mono font-extrabold text-xl text-amber-400 bg-slate-950 px-4 py-1.5 rounded-xl border border-slate-800">
                  {trackingCode}
                </span>
              </p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {t.appModalSuccessNotice}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleWhatsApp}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.appModalWhatsAppBtn}</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  {lang === 'kg' ? 'Жабуу' : 'Закрыть'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Category selector */}
              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
                  {t.appModalCategoryLabel}:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCategory('auto')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold border transition ${
                      category === 'auto'
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Car className="w-4 h-4" />
                    <span>{t.heroTabAuto}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCategory('realty')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold border transition ${
                      category === 'realty'
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>{t.heroTabRealty}</span>
                  </button>
                </div>
              </div>

              {/* Asset Name / Details */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  {t.appModalItemLabel}:
                </label>
                <input
                  type="text"
                  placeholder={category === 'auto' 
                    ? (lang === 'kg' ? 'мисалы: Toyota Camry же Lexus RX' : 'напр.: Toyota Camry или Lexus RX') 
                    : (lang === 'kg' ? 'мисалы: 2 бөлмөлүү батир, Асанбай' : 'напр.: 2-комнатная квартира, Асанбай')}
                  value={itemTitle}
                  onChange={(e) => setItemTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Price, Down payment and Term */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">
                    {t.appModalPriceUSD}:
                  </label>
                  <input
                    type="number"
                    value={targetPriceUSD}
                    onChange={(e) => setTargetPriceUSD(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">
                    {t.appModalDownPaymentUSD}:
                  </label>
                  <input
                    type="number"
                    value={downPaymentUSD}
                    onChange={(e) => setDownPaymentUSD(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">
                    {t.appModalTerm}:
                  </label>
                  <select
                    value={termMonths}
                    onChange={(e) => setTermMonths(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-medium"
                  >
                    <option value={12}>1 {lang === 'kg' ? 'жыл' : 'год'} (12 {lang === 'kg' ? 'ай' : 'мес'})</option>
                    <option value={24}>2 {lang === 'kg' ? 'жыл' : 'года'} (24 {lang === 'kg' ? 'ай' : 'мес'})</option>
                    <option value={36}>3 {lang === 'kg' ? 'жыл' : 'года'} (36 {lang === 'kg' ? 'ай' : 'мес'})</option>
                    <option value={48}>4 {lang === 'kg' ? 'жыл' : 'года'} (48 {lang === 'kg' ? 'ай' : 'мес'})</option>
                    <option value={60}>5 {lang === 'kg' ? 'жыл' : 'лет'} (60 {lang === 'kg' ? 'ай' : 'мес'})</option>
                    {category === 'realty' && (
                      <>
                        <option value={84}>7 {lang === 'kg' ? 'жыл' : 'лет'} (84 {lang === 'kg' ? 'ай' : 'мес'})</option>
                        <option value={120}>10 {lang === 'kg' ? 'жыл' : 'лет'} (120 {lang === 'kg' ? 'ай' : 'мес'})</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              {/* Personal Data */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    {t.appModalName} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'kg' ? 'Толук атыңызды жазыңыз' : 'Ваше полное имя'}
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    {t.appModalPhone} *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+996 (___) __-__-__"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Employment and Income */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    {t.appModalIncomeSource}:
                  </label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Жеке ишкер (ИП/Патент)">{lang === 'kg' ? 'Жеке ишкер (ИП / Патент)' : 'Индивидуальный предприниматель (ИП / Патент)'}</option>
                    <option value="Мамлекеттик кызмат">{lang === 'kg' ? 'Мамлекеттик кызмат' : 'Госслужба'}</option>
                    <option value="Жеке компанияда">{lang === 'kg' ? 'Жеке компанияда кызматкер' : 'Сотрудник в частной компании'}</option>
                    <option value="Чет өлкөдөн киреше (мигрант)">{lang === 'kg' ? 'Чет өлкөдөн киреше (мигрант)' : 'Доход из-за рубежа (мигрант)'}</option>
                    <option value="Башка">{lang === 'kg' ? 'Башка булак' : 'Другой источник'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    {t.appModalCity}:
                  </label>
                  <select
                    value={applicantCity}
                    onChange={(e) => setApplicantCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Бишкек">{lang === 'kg' ? 'Бишкек ш.' : 'г. Бишкек'}</option>
                    <option value="Ош">{lang === 'kg' ? 'Ош ш.' : 'г. Ош'}</option>
                    <option value="Жалал-Абад">{lang === 'kg' ? 'Жалал-Абад ш.' : 'г. Джалал-Абад'}</option>
                    <option value="Каракол">{lang === 'kg' ? 'Каракол ш.' : 'г. Каракол'}</option>
                    <option value="Нарын">{lang === 'kg' ? 'Нарын ш.' : 'г. Нарын'}</option>
                    <option value="Талас">{lang === 'kg' ? 'Талас ш.' : 'г. Талас'}</option>
                    <option value="Баткен">{lang === 'kg' ? 'Баткен ш.' : 'г. Баткен'}</option>
                    <option value="Чет өлкө">{lang === 'kg' ? 'Чет өлкөдө (Мигрант)' : 'За рубежом (Мигрант)'}</option>
                  </select>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition"
                  id="modal-submit-application-btn"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.appModalSubmitBtn}</span>
                </button>

                <p className="text-[11px] text-center text-slate-500 mt-2">
                  {t.appModalGuarantees}
                </p>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
