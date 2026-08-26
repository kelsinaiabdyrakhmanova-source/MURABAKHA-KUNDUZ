import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  Search, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  SlidersHorizontal
} from 'lucide-react';
import { PropertyItem, CurrencyType, LanguageType } from '../types';
import { PROPERTIES_DATA } from '../data/propertiesData';
import { formatMoney, calculateMurabaha } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';
import { PropertyDetailModal } from './PropertyDetailModal';

interface PropertyCatalogProps {
  currency: CurrencyType;
  lang: LanguageType;
  properties?: PropertyItem[];
  onApplyForProperty: (prop: PropertyItem) => void;
  onOpenCustomRequest: (type: 'auto' | 'realty') => void;
  onOpenCabinet?: () => void;
}

export const PropertyCatalog: React.FC<PropertyCatalogProps> = ({
  currency,
  lang,
  properties = PROPERTIES_DATA,
  onApplyForProperty,
  onOpenCustomRequest,
  onOpenCabinet
}) => {
  const t = translations[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedRooms, setSelectedRooms] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'area-desc'>('featured');

  const [selectedProp, setSelectedProp] = useState<PropertyItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Property types list
  const propertyTypes = [
    { value: 'all', labelKg: 'Бардык түрлөрү', labelRu: 'Все типы' },
    { value: 'Батир (Квартира)', labelKg: 'Батирлер', labelRu: 'Квартиры' },
    { value: 'Үй / Коттедж', labelKg: 'Үйлөр & Коттедж', labelRu: 'Дома и Коттеджи' },
    { value: 'Таунхаус', labelKg: 'Таунхаустар', labelRu: 'Таунхаусы' },
    { value: 'Коммерциялык', labelKg: 'Коммерциялык жайлар', labelRu: 'Коммерция' }
  ];

  // Cities
  const cities = [
    { value: 'all', labelKg: 'Бардык шаарлар', labelRu: 'Все города' },
    { value: 'Бишкек', labelKg: 'Бишкек', labelRu: 'Бишкек' },
    { value: 'Ош', labelKg: 'Ош', labelRu: 'Ош' },
    { value: 'Чүй', labelKg: 'Чүй', labelRu: 'Чуй' }
  ];

  // Filtered properties
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      const titleToSearch = lang === 'ru' && prop.titleRu ? prop.titleRu : prop.title;
      const districtToSearch = lang === 'ru' && prop.districtRu ? prop.districtRu : prop.district;
      const addressToSearch = lang === 'ru' && prop.addressRu ? prop.addressRu : prop.address;

      const matchesSearch = 
        titleToSearch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        districtToSearch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        addressToSearch.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = selectedType === 'all' || prop.type === selectedType;
      const matchesCity = selectedCity === 'all' || prop.locationCity === selectedCity;
      const matchesRooms = 
        selectedRooms === 'all' || 
        (selectedRooms === '4+' ? prop.rooms >= 4 : prop.rooms === Number(selectedRooms));

      return matchesSearch && matchesType && matchesCity && matchesRooms;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
      if (sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
      if (sortBy === 'area-desc') return b.areaSqM - a.areaSqM;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [properties, searchQuery, selectedType, selectedCity, selectedRooms, sortBy, lang]);

  const handleOpenDetail = (prop: PropertyItem) => {
    setSelectedProp(prop);
    setIsModalOpen(true);
  };

  return (
    <section id="property-catalog-section" className="py-12 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>{t.realtySectionTag}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {t.realtySectionHead}
            </h2>
            <p className="mt-1 text-sm text-slate-400 max-w-2xl">
              {t.realtySectionSub}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {onOpenCabinet && (
              <button
                onClick={onOpenCabinet}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-emerald-950"
                id="realty-catalog-post-ad-btn"
              >
                <span>+</span>
                <span>{lang === 'kg' ? 'Турак-жай жарыялоо' : 'Разместить недвижимость'}</span>
              </button>
            )}

            <button
              onClick={() => onOpenCustomRequest('realty')}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow"
              id="custom-realty-banner-btn"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>{t.realtyCustomBannerBtn}</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-8 space-y-4 shadow-xl">
          
          {/* Search and Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-8 relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.realtySearchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
                id="property-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  {t.clearFilter}
                </button>
              )}
            </div>

            <div className="sm:col-span-4 flex items-center gap-2">
              <label className="text-xs text-slate-400 whitespace-nowrap hidden sm:inline">{t.carsSortLabel}:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                id="property-sort-select"
              >
                <option value="featured">{t.carsSortFeatured}</option>
                <option value="price-asc">{t.carsSortPriceAsc}</option>
                <option value="price-desc">{t.carsSortPriceDesc}</option>
                <option value="area-desc">{lang === 'kg' ? 'Аянты: Чоң аянттар' : 'Площадь: По убыванию'}</option>
              </select>
            </div>
          </div>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800 text-xs">
            <span className="text-slate-400 font-semibold flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {lang === 'kg' ? 'Түрү:' : 'Тип:'}
            </span>

            {propertyTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className={`px-3 py-1.5 rounded-xl font-medium transition ${
                  selectedType === type.value
                    ? 'bg-amber-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {lang === 'kg' ? type.labelKg : type.labelRu}
              </button>
            ))}

            <div className="hidden lg:inline text-slate-700">|</div>

            {/* City buttons */}
            {cities.map((city) => (
              <button
                key={city.value}
                onClick={() => setSelectedCity(city.value)}
                className={`px-3 py-1.5 rounded-xl font-medium transition ${
                  selectedCity === city.value
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-slate-950 text-slate-400 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {lang === 'kg' ? city.labelKg : city.labelRu}
              </button>
            ))}
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs text-slate-400">
          <span>{t.realtyFoundText}: <strong className="text-white">{filteredProperties.length}</strong></span>
          <span className="text-amber-400 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" />
            {t.realtyUpTo10YearsBadge}
          </span>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <Building2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">{t.realtyNotFoundTitle}</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-md mx-auto">
              {t.realtyNotFoundDesc}
            </p>
            <button
              onClick={() => onOpenCustomRequest('realty')}
              className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.realtySendCustomBtn}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((prop) => {
              // Quick estimate: 20% down, 60 months
              const quickCalc = calculateMurabaha({
                priceUSD: prop.priceUSD,
                downPaymentPercent: 20,
                termMonths: 60,
                type: 'realty',
                customAnnualMarkupPercent: prop.installmentOptions.fixedMarkupAnnualPercent,
                currency
              });

              const propTitle = lang === 'ru' && prop.titleRu ? prop.titleRu : prop.title;
              const propDistrict = lang === 'ru' && prop.districtRu ? prop.districtRu : prop.district;
              const propType = lang === 'ru' && prop.typeRu ? prop.typeRu : prop.type;
              const propStateOfRepair = lang === 'ru' && prop.stateOfRepairRu ? prop.stateOfRepairRu : prop.stateOfRepair;

              return (
                <div
                  key={prop.id}
                  className="bg-slate-900 border border-slate-800 hover:border-amber-500/60 rounded-3xl overflow-hidden shadow-xl hover:shadow-amber-950/40 transition duration-300 flex flex-col group"
                  id={`property-card-${prop.id}`}
                >
                  {/* Image Container */}
                  <div className="relative h-56 bg-slate-950 overflow-hidden cursor-pointer" onClick={() => handleOpenDetail(prop)}>
                    <img
                      src={prop.imageUrl}
                      alt={propTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {prop.featured && (
                        <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-md shadow uppercase tracking-wider">
                          {lang === 'kg' ? 'Текшерилген объект' : 'Проверенный объект'}
                        </span>
                      )}
                      <span className="bg-slate-950/80 backdrop-blur-md text-amber-300 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-amber-800">
                        {propType}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-xl text-xs font-bold text-white border border-slate-800">
                      {prop.areaSqM} м²
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold mb-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{prop.locationCity}, {propDistrict}</span>
                      </div>

                      <h3 
                        onClick={() => handleOpenDetail(prop)} 
                        className="font-bold text-lg text-white group-hover:text-amber-300 transition cursor-pointer leading-snug line-clamp-2"
                      >
                        {propTitle}
                      </h3>

                      {/* Specs pills */}
                      <div className="grid grid-cols-3 gap-1.5 mt-3 text-[11px] text-slate-300">
                        <div className="bg-slate-950 p-2 rounded-xl text-center border border-slate-800/80">
                          <span className="text-slate-500 block text-[9px] uppercase">{t.realtyRooms}</span>
                          <span className="font-semibold text-slate-200">
                            {prop.rooms} {lang === 'kg' ? 'бөлмө' : 'комн.'}
                          </span>
                        </div>

                        <div className="bg-slate-950 p-2 rounded-xl text-center border border-slate-800/80">
                          <span className="text-slate-500 block text-[9px] uppercase">{t.realtyRepair}</span>
                          <span className="font-semibold text-slate-200 truncate block">
                            {propStateOfRepair.split(' ')[0]}
                          </span>
                        </div>

                        <div className="bg-slate-950 p-2 rounded-xl text-center border border-slate-800/80">
                          <span className="text-slate-500 block text-[9px] uppercase">{t.realtyDoc}</span>
                          <span className="font-semibold text-emerald-400 truncate block">
                            {lang === 'kg' ? 'Кызыл китеп' : 'Красная книга'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price and Murabaha Calculation Highlight */}
                    <div className="pt-3 border-t border-slate-800/80 bg-slate-950/60 -mx-5 -mb-5 p-5 space-y-3">
                      
                      <div className="flex items-end justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-semibold block">{t.carsCashPrice}:</span>
                          <span className="text-xl font-extrabold text-white">
                            {formatMoney(prop.priceUSD, currency)}
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] text-amber-400 font-semibold block">{t.realtyMurabaha5y}:</span>
                          <span className="text-lg font-extrabold text-amber-300">
                            {formatMoney(quickCalc.monthlyPayment, currency)} <span className="text-[11px] font-normal text-slate-400">{t.heroPerMonth}</span>
                          </span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          onClick={() => handleOpenDetail(prop)}
                          className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition text-center"
                        >
                          {t.carsDetailsBtn}
                        </button>

                        <button
                          onClick={() => onApplyForProperty(prop)}
                          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold transition flex items-center justify-center gap-1 shadow-md shadow-amber-950/50"
                        >
                          <span>{t.carsApplyBtn}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Property Detail Modal */}
      <PropertyDetailModal
        property={selectedProp}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currency={currency}
        lang={lang}
        onApplyForProperty={(p) => {
          setIsModalOpen(false);
          onApplyForProperty(p);
        }}
      />
    </section>
  );
};
