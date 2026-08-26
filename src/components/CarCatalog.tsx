import React, { useState, useMemo } from 'react';
import { 
  Car, 
  Search, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  SlidersHorizontal 
} from 'lucide-react';
import { CarItem, CurrencyType, LanguageType } from '../types';
import { CARS_DATA } from '../data/carsData';
import { formatMoney, calculateMurabaha } from '../utils/murabahaCalculator';
import { translations } from '../i18n/translations';
import { CarDetailModal } from './CarDetailModal';

interface CarCatalogProps {
  currency: CurrencyType;
  lang: LanguageType;
  cars?: CarItem[];
  onApplyForCar: (car: CarItem) => void;
  onOpenCustomRequest: (type: 'auto' | 'realty') => void;
  onOpenCabinet?: () => void;
}

export const CarCatalog: React.FC<CarCatalogProps> = ({
  currency,
  lang,
  cars = CARS_DATA,
  onApplyForCar,
  onOpenCustomRequest,
  onOpenCabinet
}) => {
  const t = translations[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedBodyType, setSelectedBodyType] = useState('all');
  const [selectedFuelType, setSelectedFuelType] = useState('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'year-desc'>('featured');
  
  const [selectedCar, setSelectedCar] = useState<CarItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Brands list
  const brands = useMemo(() => {
    const set = new Set<string>();
    cars.forEach(c => set.add(c.brand));
    return ['all', ...Array.from(set)];
  }, [cars]);

  // Filtered cars
  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const titleToSearch = lang === 'ru' && car.titleRu ? car.titleRu : car.title;
      const matchesSearch = 
        titleToSearch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.model.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesBrand = selectedBrand === 'all' || car.brand === selectedBrand;
      const matchesBody = selectedBodyType === 'all' || car.bodyType === selectedBodyType;
      const matchesFuel = selectedFuelType === 'all' || car.fuelType === selectedFuelType;

      return matchesSearch && matchesBrand && matchesBody && matchesFuel;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
      if (sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
      if (sortBy === 'year-desc') return b.year - a.year;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [searchQuery, selectedBrand, selectedBodyType, selectedFuelType, sortBy, lang]);

  const handleOpenDetail = (car: CarItem) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  return (
    <section id="cars-catalog-section" className="py-12 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Car className="w-4 h-4 text-emerald-400" />
              <span>{t.carsSectionTag}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {t.carsSectionHead}
            </h2>
            <p className="mt-1 text-sm text-slate-400 max-w-2xl">
              {t.carsSectionSub}
            </p>
          </div>

          {/* Quick Custom Car Banner Button & Post Car Ad */}
          <div className="flex items-center gap-2 flex-wrap">
            {onOpenCabinet && (
              <button
                onClick={onOpenCabinet}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-emerald-950"
                id="car-catalog-post-ad-btn"
              >
                <span>+</span>
                <span>{lang === 'kg' ? 'Автоунаа жарыялоо' : 'Разместить авто'}</span>
              </button>
            )}

            <button
              onClick={() => onOpenCustomRequest('auto')}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow"
              id="custom-car-banner-btn"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.carsCustomBannerBtn}</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-8 space-y-4 shadow-xl">
          
          {/* Top Row: Search + Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-8 relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.carsSearchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                id="car-search-input"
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
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                id="car-sort-select"
              >
                <option value="featured">{t.carsSortFeatured}</option>
                <option value="price-asc">{t.carsSortPriceAsc}</option>
                <option value="price-desc">{t.carsSortPriceDesc}</option>
                <option value="year-desc">{t.carsSortYearDesc}</option>
              </select>
            </div>
          </div>

          {/* Bottom Row: Quick Tag Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800 text-xs">
            <span className="text-slate-400 font-semibold flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {lang === 'kg' ? 'Маркасы:' : 'Марка:'}
            </span>

            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-3 py-1.5 rounded-xl font-medium transition ${
                  selectedBrand === brand
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {brand === 'all' ? (lang === 'kg' ? 'Бардык маркалар' : 'Все марки') : brand}
              </button>
            ))}

            <div className="hidden lg:inline text-slate-700">|</div>

            {/* Body type buttons */}
            {[
              { id: 'all', labelKg: 'Кузов: Баары', labelRu: 'Кузов: Все' },
              { id: 'Седан', labelKg: 'Седан', labelRu: 'Седан' },
              { id: 'Кроссовер', labelKg: 'Кроссовер', labelRu: 'Кроссовер' },
              { id: 'SUV', labelKg: 'SUV', labelRu: 'SUV' },
              { id: 'Электромобиль', labelKg: 'Электромобиль', labelRu: 'Электромобиль' }
            ].map((body) => (
              <button
                key={body.id}
                onClick={() => setSelectedBodyType(body.id)}
                className={`px-3 py-1.5 rounded-xl font-medium transition ${
                  selectedBodyType === body.id
                    ? 'bg-amber-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-950 text-slate-400 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {lang === 'kg' ? body.labelKg : body.labelRu}
              </button>
            ))}
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs text-slate-400">
          <span>{t.carsFoundText}: <strong className="text-white">{filteredCars.length}</strong></span>
          <span className="text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" />
            {t.carsAllShariahBadge}
          </span>
        </div>

        {/* Cars Grid */}
        {filteredCars.length === 0 ? (
          <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <Car className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">{t.carsNotFoundTitle}</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-md mx-auto">
              {t.carsNotFoundDesc}
            </p>
            <button
              onClick={() => onOpenCustomRequest('auto')}
              className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.carsSendCustomBtn}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => {
              // Quick estimate for card display: 25% down, 36 months
              const quickCalc = calculateMurabaha({
                priceUSD: car.priceUSD,
                downPaymentPercent: 25,
                termMonths: 36,
                type: 'auto',
                currency
              });

              const carTitle = lang === 'ru' && car.titleRu ? car.titleRu : car.title;

              return (
                <div
                  key={car.id}
                  className="bg-slate-900 border border-slate-800 hover:border-emerald-500/60 rounded-3xl overflow-hidden shadow-xl hover:shadow-emerald-950/40 transition duration-300 flex flex-col group"
                  id={`car-card-${car.id}`}
                >
                  {/* Image Container */}
                  <div className="relative h-52 bg-slate-950 overflow-hidden cursor-pointer" onClick={() => handleOpenDetail(car)}>
                    <img
                      src={car.imageUrl}
                      alt={carTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {car.featured && (
                        <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-md shadow uppercase tracking-wider">
                          {lang === 'kg' ? 'Хит сунуш' : 'Хит продаж'}
                        </span>
                      )}
                      <span className="bg-slate-950/80 backdrop-blur-md text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-emerald-800">
                        {car.condition}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-xl text-xs font-bold text-white border border-slate-800">
                      {car.year} {lang === 'kg' ? 'жыл' : 'г.'}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 
                          onClick={() => handleOpenDetail(car)} 
                          className="font-bold text-lg text-white group-hover:text-emerald-300 transition cursor-pointer leading-snug line-clamp-1"
                        >
                          {carTitle}
                        </h3>
                      </div>

                      {/* Specs pills */}
                      <div className="grid grid-cols-3 gap-1.5 mt-3 text-[11px] text-slate-300">
                        <div className="bg-slate-950 p-2 rounded-xl text-center border border-slate-800/80">
                          <span className="text-slate-500 block text-[9px] uppercase">{t.carsMileage}</span>
                          <span className="font-semibold text-slate-200">
                            {car.mileage === 0 ? (lang === 'kg' ? 'Жаңы' : 'Новый') : `${Math.round(car.mileage / 1000)} ${lang === 'kg' ? 'миң км' : 'тыс км'}`}
                          </span>
                        </div>

                        <div className="bg-slate-950 p-2 rounded-xl text-center border border-slate-800/80">
                          <span className="text-slate-500 block text-[9px] uppercase">{t.carsEngine}</span>
                          <span className="font-semibold text-slate-200 truncate block">
                            {car.fuelType}
                          </span>
                        </div>

                        <div className="bg-slate-950 p-2 rounded-xl text-center border border-slate-800/80">
                          <span className="text-slate-500 block text-[9px] uppercase">{t.carsDrive}</span>
                          <span className="font-semibold text-slate-200 truncate block">
                            {car.specs.drive.split(' ')[0]}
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
                            {formatMoney(car.priceUSD, currency)}
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] text-emerald-400 font-semibold block">{t.carsWithMurabaha}:</span>
                          <span className="text-lg font-extrabold text-emerald-400">
                            {formatMoney(quickCalc.monthlyPayment, currency)} <span className="text-[11px] font-normal text-slate-400">{t.heroPerMonth}</span>
                          </span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          onClick={() => handleOpenDetail(car)}
                          className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition text-center"
                        >
                          {t.carsDetailsBtn}
                        </button>

                        <button
                          onClick={() => onApplyForCar(car)}
                          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition flex items-center justify-center gap-1 shadow-md shadow-emerald-950/50"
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

      {/* Car Detail Modal */}
      <CarDetailModal
        car={selectedCar}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currency={currency}
        lang={lang}
        onApplyForCar={(c) => {
          setIsModalOpen(false);
          onApplyForCar(c);
        }}
      />
    </section>
  );
};
