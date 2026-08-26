import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  Sparkles, 
  RotateCcw
} from 'lucide-react';
import { LanguageType } from '../types';
import { translations } from '../i18n/translations';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  actions?: Array<{
    label: string;
    actionType: 'open-calc' | 'open-auto' | 'open-realty' | 'open-app' | 'open-whatsapp';
  }>;
}

interface MurabahaChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  onOpenApplication: (prefill?: any) => void;
  lang?: LanguageType;
}

const QUICK_QUESTIONS_KG = [
  'Мурабаха деген эмне жана ал адалбы?',
  'Кадимки банктык кредиттен эмнеси менен айырмаланат?',
  'Кандай документтер талап кылынат?',
  'Алгачкы төлөм жана мөөнөтү канча?',
  'Өзүм тапкан унаа же батирди алсам болобу?',
  'Төлөм кечиксе айып (штраф) алынабы?'
];

const QUICK_QUESTIONS_RU = [
  'Что такое Мурабаха и почему это Халяль?',
  'Чем отличается от обычного банковского кредита?',
  'Какие документы требуются?',
  'Каков первоначальный взнос и срок?',
  'Можно ли выкупить найденный мною авто/квартиру?',
  'Есть ли штрафы и пени при просрочке?'
];

const LOCAL_FALLBACK_ANSWERS_KG: Record<string, { text: string; actions?: Message['actions'] }> = {
  'default': {
    text: `Ассалому алейкум! «КУНДУЗ МУРАБАХА» — 100% шарият талаптарына ылайык (0% Риба) автоунаа жана кыймылсыз мүлктү бөлүп төлөөгө берүүчү борбор. Сизди кайсы тема кызыктырат?`,
    actions: [
      { label: 'Калькуляторду ачуу', actionType: 'open-calc' },
      { label: 'Автосалонду көрүү', actionType: 'open-auto' },
      { label: 'Онлайн өтүнмө берүү', actionType: 'open-app' }
    ]
  },
  'мурабаха': {
    text: `Мурабаха — бул ислам соода келишими. Мында компания мүлктү (унаа же батир) өз менчигине накталай сатып алат жана үстүнө ачык белгиленген үстөк баасын (маржасын) кошуп, кардарга бөлүп төлөөгө сатат. 
Баа башынан аягына чейин бекитилет жана эч качан өзгөрбөйт. Эч кандай жашыруун пайыз же сүткорлук жок!`,
    actions: [
      { label: 'Калькулятор менен эсептөө', actionType: 'open-calc' },
      { label: 'Өтүнмө калтыруу', actionType: 'open-app' }
    ]
  },
  'кредит': {
    text: `Негизги айырмачылыктар:
1. Банк акчаны пайызга (риба) берет. Биз реалдуу мүлктү накталай сатып алып, өз баасынан бөлүп төлөөгө сатабыз.
2. Банкта кечиктирүүгө айып жана пеня кошулат, бизде компаниянын пайдасына эч кандай айып алынбайт.
3. Банкта пайыздар өзгөрүшү мүмкүн, Мурабахада келишим түзүлгөндөгү баа 100% туруктуу бойдон калат.`,
    actions: [
      { label: 'Калькуляторду ачуу', actionType: 'open-calc' },
      { label: 'Кеңеш алуу', actionType: 'open-whatsapp' }
    ]
  },
  'документ': {
    text: `Талап кылынган документтер минималдуу:
1. Кыргыз Республикасынын жарандык паспорту (ID карта).
2. Киреше булагын тастыктоо (патент, ИП, айлык маалымкаты же чет өлкөдөн акча которуулар).
Сатып алынган мүлк өзү кепилдик катары саналгандыктан, кошумча күрөө талап кылынбайт!`,
    actions: [
      { label: 'Өтүнмө калтыруу', actionType: 'open-app' }
    ]
  },
  'төлөм': {
    text: `Шарттар:
• Автоунаалар: Алгачкы төлөм 20%дан 70%га чейин. Мөөнөтү 1 жылдан 5 жылга чейин (12-60 ай).
• Кыймылсыз мүлк: Алгачкы төлөм 20%дан 70%га чейин. Мөөнөтү 1 жылдан 10 жылга чейин (12-120 ай).`,
    actions: [
      { label: 'Калькуляторду эсептөө', actionType: 'open-calc' },
      { label: 'Автосалонду көрүү', actionType: 'open-auto' },
      { label: 'Батирлерди көрүү', actionType: 'open-realty' }
    ]
  },
  'айып': {
    text: `Шарият эрежелери боюнча кечиктирилген төлөмдөр үчүн компаниянын пайдасына эч кандай айып (штраф же пеня) алынбайт! Эгер кардар оор жагдайга туш болсо, төлөм мөөнөтүн кайра карап чыгуу же жеңилдетүү каралган.`,
    actions: [
      { label: 'Кеңеш алуу', actionType: 'open-whatsapp' }
    ]
  },
  'өзүм': {
    text: `Ооба, албетте! Сиз mashina.kg, house.kg, lalafo же курулуш компаниясынан өзүңүзгө жаккан унааны же үйдү таап, шилтемесин бизге жөнөтсөңүз болот. Биз аны текшерип, накталай сатып алабыз жана сизге Мурабаха менен беребиз!`,
    actions: [
      { label: 'Өз вариантымды жөнөтүү', actionType: 'open-app' }
    ]
  }
};

const LOCAL_FALLBACK_ANSWERS_RU: Record<string, { text: string; actions?: Message['actions'] }> = {
  'default': {
    text: `Ассаляму алейкум! «КУНДУЗ МУРАБАХА» — финансирование и рассрочка авто и недвижимости по стандартам Шариата (0% Риба/без процентов). Какая тема вас интересует?`,
    actions: [
      { label: 'Открыть калькулятор', actionType: 'open-calc' },
      { label: 'Каталог автомобилей', actionType: 'open-auto' },
      { label: 'Подать онлайн-заявку', actionType: 'open-app' }
    ]
  },
  'мурабаха': {
    text: `Мурабаха — это торговая сделка по нормам исламского права. Компания выкупает ваш автомобиль или объект недвижимости за 100% наличный расчет в свою собственность, добавляет открытую фиксированную торговую наценку и продает вам в рассрочку.
Цена фиксируется в договоре и не меняется ни при каких условиях!`,
    actions: [
      { label: 'Рассчитать платеж', actionType: 'open-calc' },
      { label: 'Подать заявку', actionType: 'open-app' }
    ]
  },
  'кредит': {
    text: `Главные отличия от кредита:
1. Банк дает деньги под проценты (Риба / ростовщичество). Мы продаем реальный товар в рассрочку.
2. В банке начисляются штрафы и пени в пользу банка. У нас штрафов в пользу компании нет.
3. В банке процентные ставки плавающие, а в Мурабаха цена строго зафиксирована с первого дня.`,
    actions: [
      { label: 'Открыть калькулятор', actionType: 'open-calc' },
      { label: 'Консультация в WhatsApp', actionType: 'open-whatsapp' }
    ]
  },
  'документ': {
    text: `Минимальный пакет документов:
1. Паспорт гражданина КР (ID-карта).
2. Подтверждение дохода (патент, свидетельство ИП, справка о зарплате или выписка переводов для мигрантов).
Дополнительный залог не требуется — гарантией служит сам выкупаемый объект!`,
    actions: [
      { label: 'Подать заявку', actionType: 'open-app' }
    ]
  },
  'төлөм': {
    text: `Условия рассрочки:
• Автомобили: первоначальный взнос от 20% до 70%, срок от 1 до 5 лет (12-60 месяцев).
• Недвижимость: первоначальный взнос от 20% до 70%, срок от 1 до 10 лет (12-120 месяцев).`,
    actions: [
      { label: 'Открыть калькулятор', actionType: 'open-calc' },
      { label: 'Каталог автомобилей', actionType: 'open-auto' },
      { label: 'Каталог недвижимости', actionType: 'open-realty' }
    ]
  },
  'айып': {
    text: `По нормам Шариата при задержке платежа штрафы и пени в пользу компании строго запрещены. При возникновении объективных трудностей мы согласовываем индивидуальный план реструктуризации.`,
    actions: [
      { label: 'Консультация в WhatsApp', actionType: 'open-whatsapp' }
    ]
  },
  'өзүм': {
    text: `Да, конечно! Вы можете выбрать любой автомобиль на mashina.kg или квартиру на house.kg / у строительных компаний и отправить нам ссылку. Мы проверим чистоту, выкупим за наличные и передадим вам в рассрочку по Мурабаха.`,
    actions: [
      { label: 'Отправить свой вариант', actionType: 'open-app' }
    ]
  }
};

export const MurabahaChatbot: React.FC<MurabahaChatbotProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenApplication,
  lang = 'kg'
}) => {
  const t = translations[lang];
  const quickQuestions = lang === 'ru' ? QUICK_QUESTIONS_RU : QUICK_QUESTIONS_KG;

  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: lang === 'ru'
        ? 'Ассаляму алейкум! Я виртуальный AI-консультант «КУНДУЗ МУРАБАХА». Готов ответить на все ваши вопросы по халяльной рассрочке 0% Риба на авто и недвижимость.'
        : 'Ассалому алейкум! Мен «КУНДУЗ МУРАБАХА» виртуалдык AI кеңешчиси болом. Сизге Шарият стандарттарына ылайык унаа же турак-жайды 0% Риба менен бөлүп төлөө боюнча суроолоруңузга жооп берүүгө даярмын.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actions: [
        { label: lang === 'ru' ? 'Калькулятор' : 'Калькуляторду ачуу', actionType: 'open-calc' },
        { label: lang === 'ru' ? 'Автосалон' : 'Унаалар каталогу', actionType: 'open-auto' },
        { label: lang === 'ru' ? 'Недвижимость' : 'Батирлер каталогу', actionType: 'open-realty' },
        { label: lang === 'ru' ? 'Подать заявку' : 'Өтүнмө калтыруу', actionType: 'open-app' }
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync initial message language when lang changes and user hasn't chatted much
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'welcome-1') {
      setMessages([
        {
          id: 'welcome-1',
          sender: 'bot',
          text: lang === 'ru'
            ? 'Ассаляму алейкум! Я виртуальный AI-консультант «КУНДУЗ МУРАБАХА». Готов ответить на все ваши вопросы по халяльной рассрочке 0% Риба на авто и недвижимость.'
            : 'Ассалому алейкум! Мен «КУНДУЗ МУРАБАХА» виртуалдык AI кеңешчиси болом. Сизге Шарият стандарттарына ылайык унаа же турак-жайды 0% Риба менен бөлүп төлөө боюнча суроолоруңузга жооп берүүгө даярмын.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions: [
            { label: lang === 'ru' ? 'Калькулятор' : 'Калькуляторду ачуу', actionType: 'open-calc' },
            { label: lang === 'ru' ? 'Автосалон' : 'Унаалар каталогу', actionType: 'open-auto' },
            { label: lang === 'ru' ? 'Недвижимость' : 'Батирлер каталогу', actionType: 'open-realty' },
            { label: lang === 'ru' ? 'Подать заявку' : 'Өтүнмө калтыруу', actionType: 'open-app' }
          ]
        }
      ]);
    }
  }, [lang]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const getSmartFallback = (query: string): { text: string; actions?: Message['actions'] } => {
    const q = query.toLowerCase();
    const fallbackDict = lang === 'ru' ? LOCAL_FALLBACK_ANSWERS_RU : LOCAL_FALLBACK_ANSWERS_KG;

    if (q.includes('мурабах') || q.includes('адал') || q.includes('шарият') || q.includes('халяль') || q.includes('шариат')) {
      return fallbackDict['мурабаха'];
    }
    if (q.includes('кредит') || q.includes('банк') || q.includes('айырма') || q.includes('риба') || q.includes('отлич')) {
      return fallbackDict['кредит'];
    }
    if (q.includes('документ') || q.includes('паспорт') || q.includes('күрөө') || q.includes('залог')) {
      return fallbackDict['документ'];
    }
    if (q.includes('төлөм') || q.includes('мөөнөт') || q.includes('процент') || q.includes('айлык') || q.includes('эсеп') || q.includes('платеж') || q.includes('срок') || q.includes('взнос')) {
      return fallbackDict['төлөм'];
    }
    if (q.includes('айып') || q.includes('штраф') || q.includes('пеня') || q.includes('кечик') || q.includes('просроч')) {
      return fallbackDict['айып'];
    }
    if (q.includes('өзүм') || q.includes('тапкан') || q.includes('машина.кг') || q.includes('башка') || q.includes('свой') || q.includes('нашел') || q.includes('сторонн')) {
      return fallbackDict['өзүм'];
    }
    return fallbackDict['default'];
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Call backend AI proxy
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, lang })
      });

      if (res.ok) {
        const data = await res.json();
        const botReply: Message = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: data.reply || (lang === 'ru' ? 'Спасибо! Чем еще могу помочь?' : 'Рахмат! Дагы кандай суроолоруңуз бар?'),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions: [
            { label: lang === 'ru' ? 'Рассчитать на калькуляторе' : 'Калькулятордо эсептөө', actionType: 'open-calc' },
            { label: lang === 'ru' ? 'Подать заявку' : 'Онлайн өтүнмө берүү', actionType: 'open-app' }
          ]
        };
        setMessages(prev => [...prev, botReply]);
      } else {
        throw new Error('API request failed');
      }
    } catch (err) {
      // Offline / Fallback handling
      const fallback = getSmartFallback(textToSend);
      const botReply: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: fallback.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: fallback.actions
      };
      setMessages(prev => [...prev, botReply]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (actionType: Message['actions'][0]['actionType']) => {
    if (actionType === 'open-calc') {
      onNavigate('calculator');
      onClose();
    } else if (actionType === 'open-auto') {
      onNavigate('auto');
      onClose();
    } else if (actionType === 'open-realty') {
      onNavigate('realty');
      onClose();
    } else if (actionType === 'open-app') {
      onOpenApplication();
      onClose();
    } else if (actionType === 'open-whatsapp') {
      const waText = lang === 'kg' 
        ? 'Ассалому%20алейкум!%20Кундуз%20Мурабаха%20боюнча%20суроом%20бар%20эле.'
        : 'Ассаляму%20алейкум!%20У%20меня%20есть%20вопрос%20по%20Кундуз%20Мурабаха.';
      window.open(`https://wa.me/996220438900?text=${waText}`, '_blank');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 w-[95vw] sm:w-[420px] h-[580px] max-h-[85vh] bg-slate-900 border border-emerald-700/60 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
      
      {/* Chat Header */}
      <div className="px-4 py-3.5 bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border-b border-emerald-800/40 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 border border-emerald-400/50 flex items-center justify-center text-white shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <span className="w-2.5 h-2.5 bg-emerald-400 border-2 border-slate-900 rounded-full absolute -bottom-0.5 -right-0.5"></span>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-sm text-white">{t.chatbotTitle}</h3>
              <span className="bg-emerald-950 text-emerald-300 border border-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
                0% Риба
              </span>
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {t.chatbotSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setMessages([
              {
                id: 'welcome-1',
                sender: 'bot',
                text: lang === 'ru'
                  ? 'Ассаляму алейкум! Чем я могу вам помочь по рассрочке Мурабаха?'
                  : 'Ассалому алейкум! Кандай суроолоруңуз бар? Мен сизге жардам берүүгө даярмын.',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                actions: [
                  { label: lang === 'ru' ? 'Калькулятор' : 'Калькуляторду ачуу', actionType: 'open-calc' },
                  { label: lang === 'ru' ? 'Подать заявку' : 'Өтүнмө калтыруу', actionType: 'open-app' }
                ]
              }
            ])}
            title={lang === 'kg' ? 'Чатты тазалоо' : 'Очистить чат'}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/60">
        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
            >
              {isBot && (
                <div className="w-7 h-7 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[82%] space-y-2 ${isBot ? 'items-start' : 'items-end'}`}>
                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-md ${
                    isBot
                      ? 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-sm'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-tr-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>

                {/* Optional Action Chips */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.actions.map((act, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionClick(act.actionType)}
                        className="text-[11px] font-semibold bg-slate-900 hover:bg-emerald-950 text-emerald-400 border border-emerald-800/80 hover:border-emerald-500 px-3 py-1 rounded-xl transition flex items-center gap-1 shadow-sm"
                      >
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        <span>{act.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                <span className={`block text-[10px] text-slate-500 ${isBot ? 'text-left' : 'text-right'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-2.5 items-center text-slate-400 text-xs">
            <div className="w-7 h-7 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-2xl flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[11px] text-slate-400 ml-1">
                {lang === 'kg' ? 'Жооп даярдалууда...' : 'Подготовка ответа...'}
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Bar */}
      <div className="px-3 py-2 bg-slate-950 border-t border-slate-800/80 overflow-x-auto whitespace-nowrap flex gap-1.5 no-scrollbar">
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="text-[11px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-emerald-300 px-3 py-1.5 rounded-xl border border-slate-800 flex-shrink-0 transition"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2"
      >
        <input
          type="text"
          placeholder={t.chatbotPlaceholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white rounded-xl shadow-lg transition flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
