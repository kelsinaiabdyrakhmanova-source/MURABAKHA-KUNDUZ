import React from 'react';
import { 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Clock,
  ExternalLink,
  Navigation,
  MessageCircle,
  Car
} from 'lucide-react';
import { LanguageType } from '../types';
import { translations } from '../i18n/translations';

interface FooterProps {
  onNavClick: (tab: any) => void;
  onOpenApplication: () => void;
  lang?: LanguageType;
}

export const Footer: React.FC<FooterProps> = ({
  onNavClick,
  onOpenApplication,
  lang = 'kg'
}) => {
  const t = translations[lang];

  const gisUrl = 'https://2gis.kg/osh/search/%D0%9E%D1%88%20%D0%9A%D0%BE%D0%BA%D1%83%D0%BC-%D0%B1%D0%B8%D0%B9%20102';

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-emerald-950/80 pt-16 pb-12 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Statement (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 border border-emerald-500/40 p-2 flex items-center justify-center shadow-lg">
                <Building2 className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="font-display font-extrabold text-lg text-white">КУНДУЗ МУРАБАХА</span>
                <span className="block text-[10px] uppercase font-bold text-amber-400 font-ui">
                  {t.footerTagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-ui">
              {t.footerDesc}
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-950/50 p-2.5 rounded-xl border border-emerald-800/40">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{t.footerHalalGuarantee}</span>
            </div>

            {/* Direct Quick Apply Button */}
            <div className="pt-1">
              <button
                onClick={onOpenApplication}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition shadow-md hover:shadow-emerald-500/20"
              >
                {t.footerLeaveAppBtn}
              </button>
            </div>
          </div>

          {/* Col 2: Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              {t.footerNavHeading}
            </h4>
            <ul className="space-y-2 text-xs font-ui">
              <li>
                <button onClick={() => onNavClick('auto')} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{t.footerNavAuto}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('realty')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t.footerNavRealty}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('custom')} className="hover:text-teal-400 transition flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-teal-400" />
                  <span>{t.footerNavCustom}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contacts & Schedule (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              {t.footerContactHeading}
            </h4>
            
            {/* Phone Numbers */}
            <div className="space-y-2 text-xs">
              <a 
                href="tel:+996220438900" 
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800/80 transition group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-950/80 border border-emerald-600/40 flex items-center justify-center text-emerald-400">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">{lang === 'kg' ? 'Негизги номер / WhatsApp' : 'Основной / WhatsApp'}</div>
                    <span className="font-bold text-white text-xs group-hover:text-emerald-300 transition">+996 220 438 900</span>
                  </div>
                </div>
                <MessageCircle className="w-4 h-4 text-emerald-400 opacity-70 group-hover:opacity-100" />
              </a>

              <a 
                href="tel:+996225422881" 
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/80 transition group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-950/80 border border-amber-600/40 flex items-center justify-center text-amber-400">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">{lang === 'kg' ? 'Кошумча номер / Call-борбор' : 'Дополнительный / Call-центр'}</div>
                    <span className="font-bold text-white text-xs group-hover:text-amber-300 transition">+996 225 422 881</span>
                  </div>
                </div>
                <Phone className="w-4 h-4 text-amber-400 opacity-70 group-hover:opacity-100" />
              </a>
            </div>

            {/* Email */}
            <a 
              href="mailto:mametovakunduz332@gmail.com" 
              className="flex items-center gap-2 text-xs text-slate-300 hover:text-white p-2 rounded-lg bg-slate-900/50 border border-slate-800 transition"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span className="truncate">mametovakunduz332@gmail.com</span>
            </a>

            {/* Work Schedule */}
            <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>{t.footerWorkingHours}</span>
              </div>
              <p className="text-[11px] text-emerald-400 font-medium leading-tight">
                {t.footerWorkingDays}
              </p>
              <p className="text-[10px] text-slate-400">
                {lang === 'kg' ? 'Эртең мененки 09:00дөн түнкү 23:00гө чейин кардарларды кабыл алабыз' : 'Прием клиентов и оформление с 09:00 до 23:00'}
              </p>
            </div>
          </div>

          {/* Col 4: Address & 2GIS Map Card (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider flex items-center justify-between">
              <span>{t.footerOfficeHeading}</span>
              <span className="text-[10px] text-emerald-400 font-normal">2GIS • Ош</span>
            </h4>

            {/* Osh Address Card */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 space-y-3 shadow-lg">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-900/80 border border-emerald-500/50 flex items-center justify-center text-emerald-300 flex-shrink-0 mt-0.5 shadow-inner">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                    {t.footerOshOfficeDesc}
                  </div>
                  <h5 className="font-bold text-white text-xs leading-snug mt-0.5">
                    {t.footerOshOffice}
                  </h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    г. Ош, ул. Смутту / Кокум-бий 102
                  </p>
                </div>
              </div>

              {/* 2GIS Action Button */}
              <div className="pt-1 flex flex-col sm:flex-row gap-2">
                <a
                  href={gisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>2GIS Карта</span>
                </a>

                <a
                  href="https://maps.google.com/?q=Ош+Кокум-бий+102"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-700 transition"
                  title="Google Maps"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-400" />
                  <span>Google</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} «КУНДУЗ МУРАБАХА». {t.footerAllRights}.</p>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>{t.footerAaoifiNote}</span>
            <span>•</span>
            <span>{t.footerKrLawNote}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

