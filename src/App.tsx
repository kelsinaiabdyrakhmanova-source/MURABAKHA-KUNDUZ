import React, { useState, useEffect } from 'react';
import { Car, Building2, PlusCircle, ArrowRight, ChevronRight } from 'lucide-react';
import { CurrencyType, LanguageType, ApplicationSubmission, CarItem, PropertyItem } from './types';
import { CARS_DATA } from './data/carsData';
import { PROPERTIES_DATA } from './data/propertiesData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MurabahaCalculator } from './components/MurabahaCalculator';
import { CarCatalog } from './components/CarCatalog';
import { PropertyCatalog } from './components/PropertyCatalog';
import { CustomItemRequest } from './components/CustomItemRequest';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ApplicationFormModal } from './components/ApplicationFormModal';
import { ApplicationTrackerModal } from './components/ApplicationTrackerModal';
import { QuickContactFloating } from './components/QuickContactFloating';
import { MurabahaChatbot } from './components/MurabahaChatbot';
import { ShariahFatwaModal } from './components/ShariahFatwaModal';
import { PersonalCabinet } from './components/PersonalCabinet';
import { CarDetailModal } from './components/CarDetailModal';
import { PropertyDetailModal } from './components/PropertyDetailModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'auto' | 'realty' | 'calculator' | 'custom' | 'faq' | 'cabinet'>('all');
  const [currency, setCurrency] = useState<CurrencyType>('USD');
  const [lang, setLang] = useState<LanguageType>(() => {
    try {
      const saved = localStorage.getItem('kunduz_murabaha_lang') as LanguageType;
      if (saved === 'kg' || saved === 'ru') return saved;
    } catch (e) {}
    return 'kg';
  });

  const handleSetLang = (newLang: LanguageType) => {
    setLang(newLang);
    try {
      localStorage.setItem('kunduz_murabaha_lang', newLang);
    } catch (e) {}
  };

  // Stored Inventory (Cars) with LocalStorage persistence
  const [cars, setCars] = useState<CarItem[]>(() => {
    try {
      const saved = localStorage.getItem('kunduz_murabaha_cars');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return CARS_DATA;
  });

  useEffect(() => {
    try {
      localStorage.setItem('kunduz_murabaha_cars', JSON.stringify(cars));
    } catch (e) {}
  }, [cars]);

  // Stored Inventory (Properties) with LocalStorage persistence
  const [properties, setProperties] = useState<PropertyItem[]>(() => {
    try {
      const saved = localStorage.getItem('kunduz_murabaha_properties');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return PROPERTIES_DATA;
  });

  useEffect(() => {
    try {
      localStorage.setItem('kunduz_murabaha_properties', JSON.stringify(properties));
    } catch (e) {}
  }, [properties]);

  // Stored Submissions in local storage
  const [submissions, setSubmissions] = useState<ApplicationSubmission[]>(() => {
    try {
      const saved = localStorage.getItem('kunduz_murabaha_submissions');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    // Seed sample recent application so users can see how tracking works
    return [
      {
        id: 'sample-1',
        trackingCode: 'KM-AUT-829145',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        category: 'auto',
        itemTitle: 'Toyota Camry 75 (2023)',
        applicantName: 'Азамат Исмаилов',
        applicantPhone: '+996 700 123456',
        applicantCity: 'Бишкек',
        employmentType: 'Жеке ишкер (ИП/Патент)',
        monthlyIncomeUSD: 1400,
        targetPriceUSD: 31500,
        downPaymentUSD: 7875,
        termMonths: 36,
        status: 'Шарияттык текшерүүдө'
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('kunduz_murabaha_submissions', JSON.stringify(submissions));
    } catch (e) {}
  }, [submissions]);

  // Modal States
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isFatwaOpen, setIsFatwaOpen] = useState(false);
  const [prefillApplicationData, setPrefillApplicationData] = useState<any>(undefined);

  // Detail Modal States for Cabinet/Catalogs
  const [selectedDetailCar, setSelectedDetailCar] = useState<CarItem | null>(null);
  const [selectedDetailProperty, setSelectedDetailProperty] = useState<PropertyItem | null>(null);

  const handleOpenApplication = (prefill?: any) => {
    setPrefillApplicationData(prefill);
    setIsApplicationOpen(true);
  };

  const handleApplyForCar = (car: CarItem) => {
    handleOpenApplication({
      category: 'auto',
      itemId: car.id,
      itemTitle: `${car.title} (${car.year}${lang === 'ru' ? ' г.' : '-жыл'})`,
      priceUSD: car.priceUSD,
      downPaymentUSD: (car.priceUSD * (car.minDownPaymentPercent || 25)) / 100,
      termMonths: 36
    });
  };

  const handleApplyForProperty = (prop: PropertyItem) => {
    handleOpenApplication({
      category: 'realty',
      itemId: prop.id,
      itemTitle: `${lang === 'ru' ? prop.titleRu || prop.title : prop.title} (${lang === 'ru' ? prop.locationCityRu || prop.locationCity : prop.locationCity})`,
      priceUSD: prop.priceUSD,
      downPaymentUSD: (prop.priceUSD * (prop.minDownPaymentPercent || 20)) / 100,
      termMonths: 60
    });
  };

  const handleApplyWithCalcData = (calcData: {
    category: 'auto' | 'realty';
    priceUSD: number;
    downPaymentUSD: number;
    termMonths: number;
    monthlyUSD: number;
  }) => {
    const itemPrefix = calcData.category === 'auto'
      ? (lang === 'ru' ? 'Расчет автомобиля' : 'Автоунаа эсеби')
      : (lang === 'ru' ? 'Расчет недвижимости' : 'Кыймылсыз мүлк эсеби');
    
    handleOpenApplication({
      category: calcData.category,
      itemTitle: `${itemPrefix} (Murabaha)`,
      priceUSD: calcData.priceUSD,
      downPaymentUSD: calcData.downPaymentUSD,
      termMonths: calcData.termMonths
    });
  };

  const handleSubmitApplication = (submission: ApplicationSubmission) => {
    setSubmissions((prev) => [submission, ...prev]);
  };

  const handleOpenCustomRequest = (type: 'auto' | 'realty') => {
    setActiveTab('custom');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Inventory Management Handlers for Personal Cabinet
  const handleAddCar = (newCar: CarItem) => {
    setCars((prev) => [newCar, ...prev]);
  };

  const handleAddProperty = (newProperty: PropertyItem) => {
    setProperties((prev) => [newProperty, ...prev]);
  };

  const handleDeleteCar = (id: string) => {
    setCars((prev) => prev.filter((c) => c.id !== id));
  };

  const handleDeleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const handleUpdateCarPrice = (id: string, newPrice: number) => {
    setCars((prev) =>
      prev.map((c) => (c.id === id ? { ...c, priceUSD: newPrice } : c))
    );
  };

  const handleUpdatePropertyPrice = (id: string, newPrice: number) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, priceUSD: newPrice } : p))
    );
  };

  const handleUpdateSubmissionStatus = (id: string, newStatus: string) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Global Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currency={currency}
        setCurrency={setCurrency}
        lang={lang}
        setLang={handleSetLang}
        onOpenApplication={handleOpenApplication}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenChatbot={() => setIsChatbotOpen(true)}
        onOpenFatwa={() => setIsFatwaOpen(true)}
        savedCount={0}
      />

      {/* Main Content Areas */}
      <main className="flex-1">
        
        {activeTab === 'all' && (
          <>
            <Hero
              onSelectCategory={(cat) => {
                setActiveTab(cat);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenCalculator={() => {
                setActiveTab('calculator');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenApplication={(prefill) => handleOpenApplication(prefill)}
              onOpenChatbot={() => setIsChatbotOpen(true)}
              onOpenFatwa={() => setIsFatwaOpen(true)}
              currency={currency}
              lang={lang}
              carsCount={cars.length}
              propertiesCount={properties.length}
            />

            {/* Sections Directory Hub */}
            <div className="bg-slate-950 border-b border-slate-800/80 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                
                {/* Custom Item Request */}
                <CustomItemRequest
                  currency={currency}
                  onSubmitCustom={handleSubmitApplication}
                  lang={lang}
                />

                {/* FAQ Section */}
                <FaqSection lang={lang} />
              </div>
            </div>
          </>
        )}

        {activeTab === 'auto' && (
          <CarCatalog
            currency={currency}
            cars={cars}
            onApplyForCar={handleApplyForCar}
            onOpenCustomRequest={handleOpenCustomRequest}
            onOpenCabinet={() => {
              setActiveTab('cabinet');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            lang={lang}
          />
        )}

        {activeTab === 'realty' && (
          <PropertyCatalog
            currency={currency}
            properties={properties}
            onApplyForProperty={handleApplyForProperty}
            onOpenCustomRequest={handleOpenCustomRequest}
            onOpenCabinet={() => {
              setActiveTab('cabinet');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            lang={lang}
          />
        )}

        {activeTab === 'cabinet' && (
          <PersonalCabinet
            currency={currency}
            lang={lang}
            cars={cars}
            properties={properties}
            submissions={submissions}
            onAddCar={handleAddCar}
            onAddProperty={handleAddProperty}
            onDeleteCar={handleDeleteCar}
            onDeleteProperty={handleDeleteProperty}
            onUpdateCarPrice={handleUpdateCarPrice}
            onUpdatePropertyPrice={handleUpdatePropertyPrice}
            onUpdateSubmissionStatus={handleUpdateSubmissionStatus}
            onViewCarDetail={(car) => setSelectedDetailCar(car)}
            onViewPropertyDetail={(prop) => setSelectedDetailProperty(prop)}
            onNavigateToCatalog={(cat) => {
              setActiveTab(cat);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenCustomRequest={handleOpenCustomRequest}
          />
        )}

        {activeTab === 'calculator' && (
          <div className="pt-6">
            <MurabahaCalculator
              currency={currency}
              onApplyWithData={handleApplyWithCalcData}
              lang={lang}
            />
          </div>
        )}

        {activeTab === 'custom' && (
          <div className="pt-6">
            <CustomItemRequest
              currency={currency}
              onSubmitCustom={handleSubmitApplication}
              lang={lang}
            />
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="pt-6">
            <FaqSection lang={lang} />
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer
        onNavClick={(tab) => {
          setActiveTab(tab as any);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenApplication={() => handleOpenApplication()}
        lang={lang}
      />

      {/* Floating Hotline & AI Chatbot Contact */}
      <QuickContactFloating 
        onOpenChatbot={() => setIsChatbotOpen(true)} 
        lang={lang}
      />

      {/* AI Islamic Finance Chatbot */}
      <MurabahaChatbot
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        onNavigate={(tab) => {
          setActiveTab(tab as any);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenApplication={(prefill) => handleOpenApplication(prefill)}
        lang={lang}
      />

      {/* Shariah Fatwa & Compliance Certificate Modal */}
      <ShariahFatwaModal
        isOpen={isFatwaOpen}
        onClose={() => setIsFatwaOpen(false)}
        lang={lang}
      />

      {/* Application Form Modal */}
      <ApplicationFormModal
        isOpen={isApplicationOpen}
        onClose={() => setIsApplicationOpen(false)}
        currency={currency}
        prefillData={prefillApplicationData}
        onSubmitApplication={handleSubmitApplication}
        lang={lang}
      />

      {/* Application Tracking Modal */}
      <ApplicationTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        submissions={submissions}
        currency={currency}
        lang={lang}
      />

      {/* Car Detail Modal from Cabinet / Catalog */}
      <CarDetailModal
        car={selectedDetailCar}
        isOpen={!!selectedDetailCar}
        onClose={() => setSelectedDetailCar(null)}
        currency={currency}
        lang={lang}
        onApplyForCar={(car) => {
          setSelectedDetailCar(null);
          handleApplyForCar(car);
        }}
      />

      {/* Property Detail Modal from Cabinet / Catalog */}
      <PropertyDetailModal
        property={selectedDetailProperty}
        isOpen={!!selectedDetailProperty}
        onClose={() => setSelectedDetailProperty(null)}
        currency={currency}
        lang={lang}
        onApplyForProperty={(prop) => {
          setSelectedDetailProperty(null);
          handleApplyForProperty(prop);
        }}
      />

    </div>
  );
}
