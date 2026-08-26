import React, { useState } from 'react';
import { 
  Sparkles, 
  Car, 
  Building2, 
  Link as LinkIcon, 
  CheckCircle, 
  Send, 
  ShieldCheck,
  BadgeDollarSign,
  Users,
  FileCheck2,
  PhoneCall,
  Clock,
  TrendingUp,
  ShoppingCart,
  Percent,
  Calendar,
  DollarSign,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ApplicationSubmission, CurrencyType, LanguageType } from '../types';
import { translations } from '../i18n/translations';

interface CustomItemRequestProps {
  currency: CurrencyType;
  lang?: LanguageType;
  onSubmitCustom: (submission: ApplicationSubmission) => void;
}

export const CustomItemRequest: React.FC<CustomItemRequestProps> = ({
  currency,
  lang = 'kg',
  onSubmitCustom
}) => {
  const [mode, setMode] = useState<'sell' | 'buy'>('sell');
  const [category, setCategory] = useState<'auto' | 'realty'>('auto');
  const [itemTitle, setItemTitle] = useState('');
  const [itemLink, setItemLink] = useState('');
  const [itemCondition, setItemCondition] = useState<string>('used');
  const [targetPrice, setTargetPrice] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [termMonths, setTermMonths] = useState('36');
  const [urgentSale, setUrgentSale] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantCity, setApplicantCity] = useState('Ош');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState('');
  const t = translations[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone || !itemTitle) return;

    const generatedCode = `KM-${mode === 'sell' ? 'SELL' : 'BUY'}-${category === 'auto' ? 'AUT' : 'REA'}-${Math.floor(100000 + Math.random() * 900000)}`;
    
    const modePrefix = mode === 'sell'
      ? (lang === 'kg' ? '🚨 [ЗАЯВКА: САТАМ] ' : '🚨 [ЗАЯВКА: ПРОДАЮ] ')
      : (lang === 'kg' ? '🛒 [ЗАЯВКА: САТЫП АЛАМ] ' : '🛒 [ЗАЯВКА: КУПЛЮ] ');

    const categoryPrefix = category === 'auto'
      ? (lang === 'kg' ? 'Унаа: ' : 'Авто: ')
      : (lang === 'kg' ? 'Кыймылсыз мүлк: ' : 'Недвижимость: ');

    const conditionLabel = category === 'auto'
      ? (itemCondition === 'new' 
          ? (lang === 'kg' ? 'Жаңы / Салондон' : 'Новое / Из салона') 
          : (lang === 'kg' ? 'Айдалган / Б/У' : 'С пробегом (Б/У)'))
      : (itemCondition === 'new_repair' 
          ? (lang === 'kg' ? 'Евроремонт / Жаңы' : 'Евроремонт / Отличное')
          : itemCondition === 'under_construction'
          ? (lang === 'kg' ? 'ПСО / Курулуп жатат' : 'ПСО / Строящееся')
          : (lang === 'kg' ? 'Жакшы / Экинчилик (Вторичка)' : 'Вторичное / Хорошее'));

    const newSubmission: ApplicationSubmission = {
      id: `app-${Date.now()}`,
      trackingCode: generatedCode,
      createdAt: new Date().toISOString(),
      category: 'custom',
      itemTitle: `${modePrefix}${categoryPrefix}${itemTitle}`,
      applicantName,
      applicantPhone,
      applicantCity,
      employmentType: mode === 'sell' 
        ? (lang === 'kg' ? 'Мүлктүн ээси (Сатуучу)' : 'Владелец объекта (Продавец)')
        : (lang === 'kg' ? 'Кардар (Сатып алуучу / Мурабаха)' : 'Клиент (Покупатель в рассрочку)'),
      monthlyIncomeUSD: 1500,
      targetPriceUSD: Number(targetPrice) || 20000,
      downPaymentUSD: mode === 'sell' ? 0 : (Number(downPayment) || 5000),
      termMonths: mode === 'sell' ? 0 : Number(termMonths) || 36,
      customItemLinkOrDetails: `${urgentSale ? (lang === 'kg' ? '⚡ ТЕЗ АРАДА САТУУ (Срочно)!\n' : '⚡ СРОЧНАЯ ПРОДАЖА!\n') : ''}${itemLink ? (lang === 'kg' ? `Шилтеме: ${itemLink}\n` : `Ссылка: ${itemLink}\n`) : ''}${mode === 'sell' ? (lang === 'kg' ? `Абалы/Оңдолушу: ${conditionLabel}\n` : `Состояние/Ремонт: ${conditionLabel}\n`) : ''}${notes}`,
      status: 'Жаңы'
    };

    onSubmitCustom(newSubmission);
    setTrackingId(generatedCode);
    setSubmitted(true);

    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // safe fallback
    }
  };

  return (
    <section id="custom-request-section" className="py-16 bg-slate-950 text-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{t.customBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            {t.customTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 font-ui leading-relaxed">
            {t.customSubtitle}
          </p>
        </div>

        {/* 2 Big Action Tabs: ПРОДАЮ vs КУПЛЮ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-3xl mx-auto">
          {/* TAB 1: ПРОДАЮ */}
          <button
            type="button"
            onClick={() => setMode('sell')}
            className={`p-4 sm:p-5 rounded-2xl font-display text-left border transition-all duration-200 relative overflow-hidden shadow-xl flex items-start gap-4 ${
              mode === 'sell'
                ? 'bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-950 border-emerald-500 ring-2 ring-emerald-500/30'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition ${
              mode === 'sell' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' 
                : 'bg-slate-800 text-slate-400'
            }`}>
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                  {lang === 'kg' ? '1-пункт' : 'Пункт 1'}
                </span>
                <span className="text-xs text-slate-400 font-ui">{lang === 'kg' ? 'Сатуучуларга' : 'Для продавцов'}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                {lang === 'kg' ? 'Заявка «САТАМ»' : 'Заявка «ПРОДАЮ»'}
              </h3>
              <p className="text-xs text-slate-300 font-ui mt-1 leading-snug">
                {lang === 'kg' 
                  ? 'Мүлкүңүздү бөлүп төлөөгө сатыңыз. Сизге 100% накталай төлөнөт!' 
                  : 'Продайте ваш авто/жилье. 100% оплата наличными продавцу сразу!'}
              </p>
            </div>
            {mode === 'sell' && (
              <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"></div>
            )}
          </button>

          {/* TAB 2: КУПЛЮ */}
          <button
            type="button"
            onClick={() => setMode('buy')}
            className={`p-4 sm:p-5 rounded-2xl font-display text-left border transition-all duration-200 relative overflow-hidden shadow-xl flex items-start gap-4 ${
              mode === 'buy'
                ? 'bg-gradient-to-br from-amber-950/90 via-slate-900 to-slate-950 border-amber-500 ring-2 ring-amber-500/30'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition ${
              mode === 'buy' 
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-900/50' 
                : 'bg-slate-800 text-slate-400'
            }`}>
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-800">
                  {lang === 'kg' ? '2-пункт' : 'Пункт 2'}
                </span>
                <span className="text-xs text-slate-400 font-ui">{lang === 'kg' ? 'Сатып алуучуларга' : 'Для покупателей'}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                {lang === 'kg' ? 'Заявка «САТЫП АЛАМ»' : 'Заявка «КУПЛЮ»'}
              </h3>
              <p className="text-xs text-slate-300 font-ui mt-1 leading-snug">
                {lang === 'kg' 
                  ? 'Өзүңүз тапкан вариантты Мурабаха (0% Риба) менен бөлүп төлөөгө алыңыз.' 
                  : 'Выкупим найденный вами авто/объект в рассрочку по нормам Мурабаха.'}
              </p>
            </div>
            {mode === 'buy' && (
              <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]"></div>
            )}
          </button>
        </div>

        {/* Dynamic Highlight Perks based on selected Mode */}
        {mode === 'sell' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-8">
            <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-600/40 flex items-center justify-center text-emerald-400 flex-shrink-0">
                <BadgeDollarSign className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs font-display">
                  {lang === 'kg' ? '100% Накталай төлөм' : '100% Оплата наличными'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-ui">
                  {lang === 'kg' ? 'Сиз өзүңүз койгон бааны накталай аласыз, сатып алуучу компанияга төлөйт.' : 'Вы получаете всю сумму за объект на руки сразу. Рассрочку берет на себя компания.'}
                </p>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-950 border border-amber-600/40 flex items-center justify-center text-amber-400 flex-shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs font-display">
                  {lang === 'kg' ? 'Даяр кардарлар базасы' : 'Готовая база покупателей'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-ui">
                  {lang === 'kg' ? 'Күн сайын 500дөн ашык текшерилген кардарлар бөлүп төлөөгө мүлк издешет.' : 'Ежедневно сотни проверенных покупателей ищут объекты в исламскую рассрочку.'}
                </p>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-950 border border-teal-600/40 flex items-center justify-center text-teal-400 flex-shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs font-display">
                  {lang === 'kg' ? 'Юридикалык тазалык' : 'Юридическая чистота'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-ui">
                  {lang === 'kg' ? '«Унаа» жана Мамкаттоодо кайра каттоону адистер толук коштойт.' : 'Полное документальное сопровождение и переоформление сделки под ключ.'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-8">
            <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-950 border border-amber-600/40 flex items-center justify-center text-amber-400 flex-shrink-0">
                <Percent className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs font-display">
                  {lang === 'kg' ? '0% Риба • Шарият нормасы' : '0% Риба • Нормы Шариата'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-ui">
                  {lang === 'kg' ? 'Ачык белгиленген соода үстөгү, эч кандай жашыруун пайыз же айып пул жок.' : 'Фиксированная торговая наценка Мурабаха без скрытых комиссий и процентов.'}
                </p>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-600/40 flex items-center justify-center text-emerald-400 flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs font-display">
                  {lang === 'kg' ? 'Каалаган вариантты сатып алуу' : 'Свобода выбора объекта'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-ui">
                  {lang === 'kg' ? 'Mashina.kg, House.kg же тааныштарыңыздан жаккан авто/үйдү сатып беребиз.' : 'Выкупаем выбранный вами вариант у частных лиц, с авторынка или объявлений.'}
                </p>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-950 border border-teal-600/40 flex items-center justify-center text-teal-400 flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs font-display">
                  {lang === 'kg' ? 'Коопсуздук жана текшерүү' : 'Проверка на залог и арест'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-ui">
                  {lang === 'kg' ? 'Автоунаанын жана мүлктүн күрөөдө же айыпта жоктугу текшерилет.' : 'Проверяем чистоту документов, историю штрафов и отсутствие ограничений.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Application Form Box */}
        <div className={`bg-slate-900 border rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden transition ${
          mode === 'sell' ? 'border-emerald-500/50' : 'border-amber-500/50'
        }`}>
          
          {submitted ? (
            <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white font-display">
                {mode === 'sell'
                  ? (lang === 'kg' ? '«САТАМ» өтүнмөңүз ийгиликтүү кабыл алынды!' : 'Заявка «ПРОДАЮ» успешно принята!')
                  : (lang === 'kg' ? '«САТЫП АЛАМ» өтүнмөңүз ийгиликтүү кабыл алынды!' : 'Заявка «КУПЛЮ» успешно принята!')}
              </h3>
              <p className="text-sm text-slate-300 max-w-lg mx-auto font-ui">
                {t.customSuccessCode}: <strong className="text-amber-400 text-lg font-mono">{trackingId}</strong>.<br/>
                {mode === 'sell'
                  ? (lang === 'kg' 
                    ? 'Биздин адис 15 мүнөттүн ичинде байланышып, мүлктү баалоо жана сатуу шарттары боюнча тактайт.'
                    : 'Наш специалист свяжется с вами в течение 15 минут для согласования оценки и условий сделки.')
                  : (lang === 'kg'
                    ? 'Адисибиз көрсөтүлгөн мүлктү текшерип, сизге ылайыктуу бөлүп төлөө графигин сунуштайт.'
                    : 'Специалист проверит указанный объект и предложит удобный график исламской рассрочки.')}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setItemLink('');
                    setItemTitle('');
                    setTargetPrice('');
                    setDownPayment('');
                    setNotes('');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
                >
                  {lang === 'kg' ? 'Жаңы өтүнмө калтыруу' : 'Оставить еще одну заявку'}
                </button>
                <a
                  href="tel:+996220438900"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-lg shadow-emerald-900/30"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{lang === 'kg' ? 'Менеджерге чалуу: +996 220 438 900' : 'Позвонить менеджеру: +996 220 438 900'}</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Step 1: Category Choice (Auto / Realty) */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2 font-display">
                  {mode === 'sell' 
                    ? (lang === 'kg' ? '1. Эмнени сатасыз?' : '1. Что вы продаете?')
                    : (lang === 'kg' ? '1. Эмне сатып алгыңыз келет?' : '1. Что вы хотите приобрести?')}
                </label>
                <div className="grid grid-cols-2 gap-3 max-w-md">
                  <button
                    type="button"
                    onClick={() => setCategory('auto')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border transition ${
                      category === 'auto'
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    <Car className="w-4 h-4" />
                    <span>{t.heroTabAuto}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCategory('realty')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border transition ${
                      category === 'realty'
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>{t.heroTabRealty}</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Item Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                    {mode === 'sell'
                      ? (category === 'auto' 
                        ? (lang === 'kg' ? 'Унаанын маркасы, модели жана жылы *' : 'Марка, модель и год выпуска авто *')
                        : (lang === 'kg' ? 'Кыймылсыз мүлктүн түрү жана дареги *' : 'Тип недвижимости и адрес *'))
                      : (category === 'auto'
                        ? (lang === 'kg' ? 'Сиз каалаган унаанын маркасы / модели *' : 'Желаемый автомобиль (марка/модель) *')
                        : (lang === 'kg' ? 'Сиз издеген турак-жай (район, бөлмө саны) *' : 'Желаемая недвижимость (район, комнатность) *'))}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={category === 'auto' 
                      ? (lang === 'kg' ? 'мисалы: Toyota Camry 70, 2021, ак түс' : 'напр.: Toyota Camry 70, 2021, белый') 
                      : (lang === 'kg' ? 'мисалы: 2 бөлмөлүү батир, жер там же жер тилке, 70 м², Ош ш. Масалиев көч.' : 'напр.: 2-комн. квартира, дом или участок, 70 м², г. Ош, ул. Масалиева')}
                    value={itemTitle}
                    onChange={(e) => setItemTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-ui"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex flex-wrap items-center justify-between gap-1 font-ui">
                    <span className="flex items-center gap-1">
                      <LinkIcon className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {mode === 'sell' 
                          ? (lang === 'kg' ? 'Жарыянын шилтемеси (сөзсүз эмес)' : 'Ссылка на объявление (необязательно)')
                          : (lang === 'kg' ? 'Тапкан мүлктүн шилтемеси (сөзсүз эмес)' : 'Ссылка на найденный объект (необязательно)')}
                      </span>
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {lang === 'kg' ? 'Mashina.kg / House.kg / Lalafo же бош калтырыңыз' : 'Mashina.kg / House.kg / Lalafo (можно не указывать)'}
                    </span>
                  </label>
                  <input
                    type="url"
                    placeholder={lang === 'kg' ? 'https://... (эгер шилтеме жок болсо бош калтырыңыз)' : 'https://... (если нет ссылки, оставьте пустым)'}
                    value={itemLink}
                    onChange={(e) => setItemLink(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-ui"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    {lang === 'kg' 
                      ? '💡 Шилтеме сөзсүз эмес. Эгер шилтемеси жок болсо, бош калтырып эле жөнөтө берсеңиз болот.' 
                      : '💡 Ссылка необязательна. Если у вас нет готовой ссылки, просто оставьте поле пустым.'}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                    {mode === 'sell'
                      ? (lang === 'kg' ? 'Сиз каалаган сатуу баасы ($ USD) *' : 'Желаемая цена продажи ($ USD) *')
                      : (lang === 'kg' ? 'Болжолдуу наркы ($ USD) *' : 'Примерная стоимость объекта ($ USD) *')}
                  </label>
                  <input
                    type="number"
                    required
                    placeholder={lang === 'kg' ? 'мисалы: 22000' : 'напр.: 22000'}
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-ui"
                  />
                </div>

                {/* Additional field based on Mode: Condition for SELL, Downpayment for BUY */}
                {mode === 'sell' ? (
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                      {category === 'auto'
                        ? (lang === 'kg' ? 'Унаанын абалы:' : 'Состояние авто:')
                        : (lang === 'kg' ? 'Мүлктүн абалы / Оңдолушу (Ремонт):' : 'Состояние / Отделка недвижимости:')}
                    </label>
                    {category === 'auto' ? (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setItemCondition('used')}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                            itemCondition === 'used'
                              ? 'bg-slate-800 text-white border-emerald-500 shadow'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {lang === 'kg' ? 'Колдонулган (Б/У)' : 'С пробегом (Б/У)'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setItemCondition('new')}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                            itemCondition === 'new'
                              ? 'bg-slate-800 text-white border-emerald-500 shadow'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {lang === 'kg' ? 'Жаңы / Мыкты абалда' : 'Новое / Отличное'}
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setItemCondition('euro_renovated')}
                          className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition text-center ${
                            itemCondition === 'euro_renovated' || itemCondition === 'used'
                              ? 'bg-slate-800 text-white border-emerald-500 shadow'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {lang === 'kg' ? 'Евроремонт' : 'Евроремонт'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setItemCondition('good_condition')}
                          className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition text-center ${
                            itemCondition === 'good_condition'
                              ? 'bg-slate-800 text-white border-emerald-500 shadow'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {lang === 'kg' ? 'Жакшы / Жашоого даяр' : 'Хорошее / Вторичка'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setItemCondition('under_construction')}
                          className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition text-center ${
                            itemCondition === 'under_construction' || itemCondition === 'new'
                              ? 'bg-slate-800 text-white border-emerald-500 shadow'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {lang === 'kg' ? 'ПСО / Жаңы курулуш' : 'ПСО / Новостройка'}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                      {lang === 'kg' ? 'Сиздеги баштапкы төлөм ($ USD):' : 'Ваш первоначальный взнос ($ USD):'}
                    </label>
                    <input
                      type="number"
                      placeholder={lang === 'kg' ? 'мисалы: 5000' : 'напр.: 5000'}
                      value={downPayment}
                      onChange={(e) => setDownPayment(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 font-ui"
                    />
                  </div>
                )}
              </div>

              {/* Mode BUY Extra: Term Selection */}
              {mode === 'buy' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                      {lang === 'kg' ? 'Бөлүп төлөө мөөнөтү:' : 'Желаемый срок рассрочки:'}
                    </label>
                    <select
                      value={termMonths}
                      onChange={(e) => setTermMonths(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 font-ui"
                    >
                      <option value="12">{lang === 'kg' ? '1 жыл (12 ай)' : '1 год (12 месяцев)'}</option>
                      <option value="24">{lang === 'kg' ? '2 жыл (24 ай)' : '2 года (24 месяца)'}</option>
                      <option value="36">{lang === 'kg' ? '3 жыл (36 ай)' : '3 года (36 месяцев)'}</option>
                      <option value="48">{lang === 'kg' ? '4 жыл (48 ай)' : '4 года (48 месяцев)'}</option>
                      <option value="60">{lang === 'kg' ? '5 жыл (60 ай)' : '5 лет (60 месяцев)'}</option>
                      {category === 'realty' && (
                        <option value="120">{lang === 'kg' ? '10 жылга чейин (120 ай)' : 'до 10 лет (120 месяцев)'}</option>
                      )}
                    </select>
                  </div>

                  <div className="p-3 bg-amber-950/30 border border-amber-500/20 rounded-2xl flex items-center gap-3">
                    <Info className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <p className="text-[11px] text-slate-300 leading-snug font-ui">
                      {lang === 'kg' 
                        ? 'Компания сатуучуга накталай акчасын 100% төлөп, сиз менен Мурабаха боюнча бекитилген график түзөт.' 
                        : 'Компания выплачивает продавцу 100% наличных, а с вами фиксируется понятный график выплат.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Mode SELL Extra: Urgent Sale Switch */}
              {mode === 'sell' && (
                <div className="p-3.5 bg-amber-950/40 border border-amber-500/30 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-amber-300">
                        {lang === 'kg' ? 'Тез арада сатуу (Срочная продажа)' : 'Срочная продажа (Тез арада сатуу)'}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {lang === 'kg' ? 'Өтүнмө 1-орунга коюлуп, даяр кардарларга биринчи кезекте сунушталат' : 'Приоритетный подбор покупателей и ускоренное оформление'}
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={urgentSale}
                    onChange={(e) => setUrgentSale(e.target.checked)}
                    className="w-5 h-5 rounded accent-amber-500 cursor-pointer"
                  />
                </div>
              )}

              {/* Step 3: Applicant Contact Info */}
              <div className="pt-4 border-t border-slate-800">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-3 font-display">
                  {mode === 'sell' 
                    ? (lang === 'kg' ? '2. Сатуучунун байланыш маалыматы' : '2. Контактные данные продавца')
                    : (lang === 'kg' ? '2. Сатып алуучунун байланыш маалыматы' : '2. Контактные данные покупателя')}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                      {t.customName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'kg' ? 'Аты-жөнүңүз' : 'Ваше полное имя'}
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-ui"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                      {t.customPhone}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+996 (700) 00-00-00"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-ui"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                      {t.customCity}
                    </label>
                    <select
                      value={applicantCity}
                      onChange={(e) => setApplicantCity(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-ui"
                    >
                      <option value="Ош">{lang === 'kg' ? 'Ош ш.' : 'г. Ош'}</option>
                      <option value="Бишкек">{lang === 'kg' ? 'Бишкек ш.' : 'г. Бишкек'}</option>
                      <option value="Жалал-Абад">{lang === 'kg' ? 'Жалал-Абад ш.' : 'г. Джалал-Абад'}</option>
                      <option value="Өзгөн">{lang === 'kg' ? 'Өзгөн ш.' : 'г. Узген'}</option>
                      <option value="Кызыл-Кыя">{lang === 'kg' ? 'Кызыл-Кыя ш.' : 'г. Кызыл-Кия'}</option>
                      <option value="Каракол">{lang === 'kg' ? 'Каракол ш.' : 'г. Каракол'}</option>
                      <option value="Нарын">{lang === 'kg' ? 'Нарын ш.' : 'г. Нарын'}</option>
                      <option value="Талас">{lang === 'kg' ? 'Талас ш.' : 'г. Талас'}</option>
                      <option value="Баткен">{lang === 'kg' ? 'Баткен ш.' : 'г. Баткен'}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notes Field */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5 font-ui">
                  {category === 'realty'
                    ? (mode === 'sell'
                        ? (lang === 'kg' ? 'Кыймылсыз мүлк боюнча кошумча маалыматтар (документ, кабат, ремонт ж.б.):' : 'Дополнительные сведения о недвижимости (документы, этаж, ремонт и др.):')
                        : (lang === 'kg' ? 'Кыймылсыз мүлк боюнча кошумча каалоолор же маалымат:' : 'Дополнительные пожелания к недвижимости или контакты продавца:'))
                    : (mode === 'sell'
                        ? (lang === 'kg' ? 'Унаа боюнча кошумча маалыматтар (пробег, абалы ж.б.):' : 'Дополнительные сведения об авто (пробег, состояние и др.):')
                        : (lang === 'kg' ? 'Кошумча суроо же каалоолоруңуз:' : 'Дополнительные пожелания к авто:'))}
                </label>
                <textarea
                  rows={3}
                  placeholder={category === 'realty'
                    ? (mode === 'sell'
                        ? (lang === 'kg' 
                            ? 'Мисалы: 5-кабатта (9 кабаттуу үй), кызыл китеби/техпаспорту бар, борбордук жылытуу, эмеректери менен калат, сатуу себеби...' 
                            : 'Например: 5 этаж из 9, есть красная книга/техпаспорт, центральное отопление, с мебелью, причина продажи...')
                        : (lang === 'kg' 
                            ? 'Мисалы: 3-кабаттан жогору эмес, жанында мектеп/бала бакча болушу керек, сатуучунун же курулуш компаниянын байланышы...' 
                            : 'Например: не выше 3 этажа, наличие школы/садика рядом, контакты продавца или стройкомпании...'))
                    : (mode === 'sell'
                        ? (lang === 'kg' 
                            ? 'Мисалы: Пробеги 85 000 км, родной краска, кошумча кышкы дөңгөлөктөрү бар, сатуу себеби...' 
                            : 'Например: Пробег 85 000 км, родной окрас, комплект зимних шин, причина продажи...')
                        : (lang === 'kg' 
                            ? 'Мисалы: Сатуучунун номери, кара түс болсун, толук комплектация, өзгөчө талаптар...' 
                            : 'Например: Контакты продавца, черный салон, максимальная комплектация, особые требования...'))}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-ui placeholder:text-slate-500"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  {category === 'realty'
                    ? (lang === 'kg'
                        ? '📋 Документтери (кызыл китеп / техпаспорт), кабаты (этаж), жылытуусу жана ремонту тууралуу жазсаңыз тез бааланат.'
                        : '📋 Указание документов (техпаспорт/красная книга), этажности, отопления и мебели ускорит оценку.')
                    : (lang === 'kg'
                        ? '🚗 Унаанын абалы, жүргөн аралыгы (пробег) жана комплектациясын так жазсаңыз, тезирээк каралат.'
                        : '🚗 Указание пробега, состояния кузова и комплектации ускорит рассмотрение заявки.')}
                </p>
              </div>

              {/* Submit CTA Bar */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-ui">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>
                    {mode === 'sell'
                      ? (lang === 'kg' ? '100% Купуялуулук сакталат жана бүтүм адал шартта жүргүзүлөт' : '100% Конфиденциально. Сделка по нормам исламской торговли')
                      : t.customPrivacyNote}
                  </span>
                </div>

                <button
                  type="submit"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 font-display font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg transition transform active:scale-95 ${
                    mode === 'sell'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-900/30'
                      : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-amber-900/30'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {mode === 'sell'
                      ? (lang === 'kg' ? '«САТАМ» өтүнмөсүн жөнөтүү' : 'Отправить заявку «ПРОДАЮ»')
                      : (lang === 'kg' ? '«САТЫП АЛАМ» өтүнмөсүн жөнөтүү' : 'Отправить заявку «КУПЛЮ»')}
                  </span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};

