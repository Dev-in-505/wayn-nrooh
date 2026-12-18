import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, MapPin, Calendar, Clock, Heart, Sun, Moon, Sparkles, Compass,
  Plus, Trash2, Send, ChevronLeft, Users, Baby, Waves, Utensils,
  ShoppingBag, Trophy, Landmark, Gift, Map as MapIcon, Trees, ShieldCheck,
  ExternalLink, RotateCcw, Lock, X, Info
} from 'lucide-react';

const INITIAL_CITIES = [
  { id: 'dammam', name: 'الدمام', description: 'واجهات بحرية رحبة، حدائق عائلية ومراكز تسوق حيوية.', gradient: 'from-[#101B2B] via-[#1B3356] to-[#264B78]', highlights: ['كورنيش الدمام', 'جزيرة المرجان', 'منتزه الملك فهد'] },
  { id: 'khobar', name: 'الخبر', description: 'إطلالات بحرية، مقاهي مختصة، مطاعم عالمية وأجواء عصرية.', gradient: 'from-[#0F2027] via-[#203A43] to-[#2C5364]', highlights: ['كورنيش الخبر', 'أجدان ووك', 'شاطئ نصف القمر'] },
  { id: 'dhahran', name: 'الظهران', description: 'مركز الثقافة والفنون والتجارب المعرفية والتسوق الراقي.', gradient: 'from-[#141E30] via-[#243B55] to-[#1A2940]', highlights: ['إثراء', 'حديقة الظهران', 'مول الظهران'] },
  { id: 'jubail', name: 'الجبيل', description: 'شواطئ هادئة، واجهات بحرية منظمة ومتنزهات عائلية.', gradient: 'from-[#0D2137] via-[#163B5B] to-[#1F567D]', highlights: ['واجهة الفناتير', 'شاطئ النخيل', 'جلمودة'] },
  { id: 'ahsa', name: 'الأحساء', description: 'واحة النخيل التاريخية، الأسواق الشعبية والتجارب التراثية.', gradient: 'from-[#232526] via-[#3A2E25] to-[#5E4633]', highlights: ['سوق القيصرية', 'جبل القارة', 'واحة الأحساء'] },
  { id: 'qatif', name: 'القطيف', description: 'تاريخ عريق، أسواق شعبية ومقاهٍ وإطلالات بحرية جميلة.', gradient: 'from-[#101B2B] via-[#23394D] to-[#32516B]', highlights: ['كورنيش القطيف', 'القلعة', 'سوق الخميس'] },
  { id: 'ras_tanura', name: 'رأس تنورة', description: 'شواطئ هادئة مثالية للاسترخاء والعائلات.', gradient: 'from-[#0E2433] via-[#1C4966] to-[#296D98]', highlights: ['كورنيش رأس تنورة', 'الشاطئ العام'] },
  { id: 'buqayq', name: 'بقيق', description: 'واحة تجمع بين الطابع التراثي والأجواء الصحراوية.', gradient: 'from-[#1E2022] via-[#38322C] to-[#54493E]', highlights: ['المتنزهات المحلية'] },
  { id: 'khafji', name: 'الخفجي', description: 'واجهة بحرية جميلة وأجواء ساحلية هادئة.', gradient: 'from-[#102538] via-[#1F4463] to-[#2E628A]', highlights: ['كورنيش الخفجي'] },
  { id: 'hafar', name: 'حفر الباطن', description: 'ربيع الشرقية، أسواق نشطة وتجارب برية مميزة.', gradient: 'from-[#232526] via-[#3E3A32] to-[#5C5546]', highlights: ['سوق القيصرية الشعبي', 'البر'] },
  { id: 'nairiyah', name: 'النعيرية', description: 'وجهة الكشتات والمخيمات الربيعية والتراثية.', gradient: 'from-[#1B2228] via-[#3B3A30] to-[#5A5643]', highlights: ['مخيمات الربيع', 'السوق الشعبي'] },
];

const CATEGORIES = [
  { id: 'events', name: 'فعاليات ومهرجانات', icon: Sparkles },
  { id: 'beaches', name: 'شواطئ وكورنيش', icon: Waves },
  { id: 'parks', name: 'حدائق ومتنزهات', icon: Trees },
  { id: 'dining', name: 'مطاعم ومقاهي', icon: Utensils },
  { id: 'shopping', name: 'أسواق ومراكز تجارية', icon: ShoppingBag },
  { id: 'adventures', name: 'تجارب ومغامرات', icon: Compass },
  { id: 'kids', name: 'أماكن للأطفال', icon: Baby },
  { id: 'family', name: 'أماكن عائلية', icon: Users },
  { id: 'sports', name: 'أنشطة رياضية', icon: Trophy },
  { id: 'culture', name: 'متاحف وثقافة', icon: Landmark },
  { id: 'free', name: 'أماكن مجانية', icon: Gift },
  { id: 'tours', name: 'رحلات وتجارب سياحية', icon: MapIcon },
];

const INITIAL_EVENTS = [
  {
    id: 'demo-khobar-corniche',
    title: 'جولة مسائية على كورنيش الخبر وأجدان ووك',
    cityId: 'khobar',
    district: 'الواجهة البحرية',
    categoryId: 'beaches',
    description: 'مسار بحري مهيأ للمشي مع جلسات مفتوحة ومطاعم ومقاهي متنوعة مناسبة للعائلات والشباب. (مثال تجريبي لاختبار المنصة)',
    price: 0,
    isFree: true,
    isFamily: true,
    isKids: true,
    venueType: 'outdoor',
    audience: 'all',
    date: 'مفتوح يوميًا',
    endDate: '2027-12-31',
    hours: 'مفتوح 24 ساعة',
    mapsUrl: 'https://maps.google.com/?q=Khobar+Corniche',
    bookingUrl: '',
    isDemo: true,
    isFeatured: true,
    views: 0,
    updatedAt: '2026-12-17',
    gradient: 'from-[#0F2027] via-[#203A43] to-[#2C5364]',
  },
  {
    id: 'demo-jubail-fanateer',
    title: 'تنزه عائلي في واجهة الفناتير البحرية',
    cityId: 'jubail',
    district: 'الفناتير',
    categoryId: 'family',
    description: 'شاطئ رملي نظيف ومسارات مشي ومناطق ألعاب أطفال وجلسات عائلية هادئة. (مثال تجريبي لاختبار المنصة)',
    price: 0,
    isFree: true,
    isFamily: true,
    isKids: true,
    venueType: 'outdoor',
    audience: 'family',
    date: 'مفتوح يوميًا',
    endDate: '2027-12-31',
    hours: 'مفتوح 24 ساعة',
    mapsUrl: 'https://maps.google.com/?q=Al+Fanateer+Beach+Jubail',
    bookingUrl: '',
    isDemo: true,
    isFeatured: true,
    views: 0,
    updatedAt: '2026-12-17',
    gradient: 'from-[#0D2137] via-[#163B5B] to-[#1F567D]',
  },
  {
    id: 'demo-dhahran-ithra',
    title: 'تجربة ثقافية وفنية في مركز إثراء',
    cityId: 'dhahran',
    district: 'الظهران',
    categoryId: 'culture',
    description: 'معارض فنية، مكتبة عالمية، وورش عمل إبداعية مناسبة لجميع الأعمار. يرجى التحقق من الأوقات الرسمية قبل الزيارة. (مثال تجريبي)',
    price: 0,
    isFree: true,
    isFamily: true,
    isKids: true,
    venueType: 'indoor',
    audience: 'all',
    date: 'طوال الأسبوع',
    endDate: '2027-12-31',
    hours: 'حسب الجدول الرسمي',
    mapsUrl: 'https://maps.google.com/?q=Ithra+Dhahran',
    bookingUrl: '',
    isDemo: true,
    isFeatured: true,
    views: 0,
    updatedAt: '2026-12-17',
    gradient: 'from-[#141E30] via-[#243B55] to-[#1A2940]',
  },
  {
    id: 'demo-ahsa-qaisariya',
    title: 'جولة تراثية في سوق القيصرية بالأحساء',
    cityId: 'ahsa',
    district: 'الهفوف',
    categoryId: 'shopping',
    description: 'أحد أقدم الأسواق الشعبية في المنطقة الشرقية، يضم حرفًا تقليدية ومقاهي وأطعمة شعبية. (مثال تجريبي)',
    price: 25,
    isFree: false,
    isFamily: true,
    isKids: true,
    venueType: 'both',
    audience: 'family',
    date: 'يوميًا',
    endDate: '2027-12-31',
    hours: 'الصباح والمساء',
    mapsUrl: 'https://maps.google.com/?q=Qaisariya+Souq+Al+Ahsa',
    bookingUrl: '',
    isDemo: true,
    isFeatured: false,
    views: 0,
    updatedAt: '2026-12-17',
    gradient: 'from-[#232526] via-[#3A2E25] to-[#5E4633]',
  },
];

const cleanText = (val) => String(val || '').replace(/[<>]/g, '').trim();

const loadStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [darkMode, setDarkMode] = useState(() => loadStorage('wn_dark', false));
  const [page, setPage] = useState('home');
  const [selectedCityId, setSelectedCityId] = useState('all');
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [legalModal, setLegalModal] = useState(null);

  const [cities] = useState(INITIAL_CITIES);
  const [events, setEvents] = useState(() => loadStorage('wn_events', INITIAL_EVENTS));
  const [favorites, setFavorites] = useState(() => loadStorage('wn_favs', []));
  const [requests, setRequests] = useState(() => loadStorage('wn_requests', []));
  const [feedbacks, setFeedbacks] = useState(() => loadStorage('wn_feedbacks', []));

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterBudget, setFilterBudget] = useState('all');
  const [filterAudience, setFilterAudience] = useState('all');
  const [toast, setToast] = useState('');

  const [wizardCity, setWizardCity] = useState('khobar');
  const [wizardBudget, setWizardBudget] = useState('all');
  const [wizardWho, setWizardWho] = useState('family');
  const [wizardResults, setWizardResults] = useState(null);

  const [orgForm, setOrgForm] = useState({ name: '', org: '', email: '', phone: '', title: '', cityId: 'dammam', date: '', description: '', bookingUrl: '' });
  const [fbForm, setFbForm] = useState({ type: 'suggestion', message: '', email: '', rating: 5, consent: false });

  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [newEvent, setNewEvent] = useState({ title: '', cityId: 'dammam', categoryId: 'events', district: '', price: 0, description: '', bookingUrl: '', endDate: '2027-06-30' });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('wn_dark', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('wn_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('wn_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('wn_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('wn_feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const activeEvents = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return events.filter((e) => !e.endDate || e.endDate >= today);
  }, [events]);

  const filteredEvents = useMemo(() => {
    return activeEvents.filter((e) => {
      if (selectedCityId !== 'all' && e.cityId !== selectedCityId) return false;
      if (filterCategory !== 'all' && e.categoryId !== filterCategory) return false;
      if (filterBudget === 'free' && !e.isFree) return false;
      if (filterBudget === 'under50' && e.price > 50) return false;
      if (filterAudience === 'family' && !e.isFamily) return false;
      if (filterAudience === 'kids' && !e.isKids) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const cityObj = cities.find((c) => c.id === e.cityId);
        const match =
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          (e.district || '').toLowerCase().includes(q) ||
          (cityObj?.name || '').toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [activeEvents, selectedCityId, filterCategory, filterBudget, filterAudience, searchQuery, cities]);

  const toggleFav = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    showToast(favorites.includes(id) ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة للمفضلة ❤️');
  };

  const surpriseMe = () => {
    if (!activeEvents.length) return;
    const pick = activeEvents[Math.floor(Math.random() * activeEvents.length)];
    setSelectedEventId(pick.id);
    setPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCity = (cityId) => {
    setSelectedCityId(cityId);
    setPage('city');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDetail = (id) => {
    setSelectedEventId(id);
    setPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWizard = () => {
    const matches = activeEvents.filter((e) => {
      if (wizardCity !== 'all' && e.cityId !== wizardCity) return false;
      if (wizardBudget === 'free' && !e.isFree) return false;
      if (wizardBudget === 'under50' && e.price > 50) return false;
      if (wizardWho === 'family' && !e.isFamily) return false;
      if (wizardWho === 'kids' && !e.isKids) return false;
      return true;
    });
    setWizardResults(matches);
  };

  const submitOrganizer = (e) => {
    e.preventDefault();
    if (!orgForm.name || !orgForm.email || !orgForm.title || !orgForm.description) {
      showToast('يرجى تعبئة الحقول المطلوبة');
      return;
    }
    setRequests((prev) => [
      { id: Date.now(), ...orgForm, status: 'pending', createdAt: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);
    setOrgForm({ name: '', org: '', email: '', phone: '', title: '', cityId: 'dammam', date: '', description: '', bookingUrl: '' });
    showToast('تم إرسال طلبك للمراجعة بنجاح!');
  };

  const submitFeedback = (e) => {
    e.preventDefault();
    if (fbForm.type === 'waitlist' && !fbForm.consent) {
      showToast('يرجى الموافقة على استقبال التحديثات');
      return;
    }
    setFeedbacks((prev) => [
      { id: Date.now(), ...fbForm, createdAt: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);
    setFbForm({ type: 'suggestion', message: '', email: '', rating: 5, consent: false });
    showToast('شكرًا لمشاركتك! تم استلام رسالتك.');
  };

  const addAdminEvent = (e) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.description) {
      showToast('يرجى إدخال اسم النشاط والوصف');
      return;
    }
    const cityObj = cities.find((c) => c.id === newEvent.cityId);
    const created = {
      id: 'evt-' + Date.now(),
      title: cleanText(newEvent.title),
      cityId: newEvent.cityId,
      district: cleanText(newEvent.district) || 'المركز',
      categoryId: newEvent.categoryId,
      description: cleanText(newEvent.description),
      price: Number(newEvent.price) || 0,
      isFree: Number(newEvent.price) === 0,
      isFamily: true,
      isKids: true,
      venueType: 'outdoor',
      audience: 'all',
      date: 'محدث',
      endDate: newEvent.endDate || '2027-12-31',
      hours: 'يرجى التحقق من الجهة المنظمة',
      mapsUrl: '',
      bookingUrl: cleanText(newEvent.bookingUrl),
      isDemo: false,
      isFeatured: true,
      views: 0,
      updatedAt: new Date().toISOString().slice(0, 10),
      gradient: cityObj?.gradient || 'from-[#101B2B] to-[#264B78]',
    };
    setEvents((prev) => [created, ...prev]);
    setNewEvent({ title: '', cityId: 'dammam', categoryId: 'events', district: '', price: 0, description: '', bookingUrl: '', endDate: '2027-06-30' });
    showToast('تم نشر النشاط الجديد بنجاح!');
  };

  const selectedEvent = activeEvents.find((e) => e.id === selectedEventId);
  const currentCity = cities.find((c) => c.id === selectedCityId);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F5F7] text-[#101B2B] dark:bg-[#0A121E] dark:text-white transition-colors duration-300">
      <div className="bg-[#FF783D] text-white text-xs sm:text-sm font-medium py-2 px-4 text-center">
        نحن الآن في الافتتاح التجريبي 🚀 اكتشف الشرقية وكن من أوائل مستخدمينا
      </div>

      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#101B2B]/90 glass-panel border-b border-black/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button onClick={() => setPage('home')} className="flex items-center gap-2.5 text-right">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF783D] to-[#E85B1E] flex items-center justify-center text-white shadow-glow">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight">وين نروح؟</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#101B2B] text-white dark:bg-[#FF783D]">BETA</span>
              </div>
              <div className="text-[10px] tracking-widest opacity-60 font-semibold">WAYN NROOH</div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            {[
              ['home', 'الرئيسية'],
              ['explore', 'استكشاف وبحث'],
              ['wizard', 'وين نروح اليوم؟'],
              ['organizer', 'أضف فعاليتك'],
              ['feedback', 'شاركنا رأيك'],
              ['admin', 'الإدارة'],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setPage(id)}
                className={`px-3.5 py-2 rounded-xl transition ${
                  page === id
                    ? 'bg-[#101B2B] text-white dark:bg-[#FF783D]'
                    : 'hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="p-2.5 rounded-xl bg-[#F4F5F7] dark:bg-white/10 hover:opacity-80 transition"
              aria-label="تبديل الوضع"
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#FF783D]" /> : <Moon className="w-4 h-4 text-[#101B2B]" />}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-4">
        <div className="flex items-center gap-2 text-xs bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800/50 rounded-xl px-3.5 py-2">
          <Info className="w-4 h-4 shrink-0" />
          <span>المنصة مخصصة للمنطقة الشرقية فقط وهي حاليًا في مرحلة تجريبية (BETA)؛ أي بطاقات معروضة للمعاينة موسومة بوضوح بعبارة <strong>«بيانات تجريبية»</strong>.</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-10">
        {page === 'home' && (
          <>
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#101B2B] via-[#172840] to-[#0A121E] text-white p-6 sm:p-12 shadow-elevated">
              <div className="absolute -left-24 -top-24 w-72 h-72 rounded-full bg-[#FF783D]/20 blur-3xl pointer-events-none" />
              <div className="relative max-w-3xl space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-[#FF783D]" />
                  كل طلعة حلوة تبدأ من هنا • المنطقة الشرقية
                </div>
                <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
                  الشرقية مليانة أماكن تستاهل تكتشفها
                </h1>
                <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                  من البحر إلى الفعاليات والأسواق والتجارب.. اكتشف وين تروح اليوم في الدمام، الخبر، الظهران، الجبيل، الأحساء وباقي مدن الشرقية.
                </p>

                <div className="bg-white dark:bg-[#142033] text-[#101B2B] dark:text-white rounded-2xl p-3 sm:p-4 shadow-elevated grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <select
                    value={selectedCityId}
                    onChange={(e) => setSelectedCityId(e.target.value)}
                    className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="all">كل مدن الشرقية</option>
                    {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="all">كل التصنيفات</option>
                    {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <select
                    value={filterBudget}
                    onChange={(e) => setFilterBudget(e.target.value)}
                    className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="all">أي ميزانية</option>
                    <option value="free">مجاني فقط</option>
                    <option value="under50">أقل من 50 ريال</option>
                  </select>
                  <button
                    onClick={() => setPage('explore')}
                    className="rounded-xl bg-[#FF783D] hover:bg-[#E8652B] text-white font-semibold text-sm py-2.5 px-4 shadow-glow transition flex items-center justify-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    اكتشف الآن
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    onClick={surpriseMe}
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold transition flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#FF783D]" />
                    فاجئني بطلعة
                  </button>
                  <button
                    onClick={() => setPage('wizard')}
                    className="px-5 py-2.5 rounded-xl bg-white text-[#101B2B] text-sm font-semibold hover:opacity-90 transition"
                  >
                    المساعد الذكي «وين نروح اليوم؟»
                  </button>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold">تصنيفات الأنشطة</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => { setFilterCategory(cat.id); setPage('explore'); }}
                      className="card-hover bg-white dark:bg-[#142033] p-4 rounded-2xl border border-black/5 dark:border-white/10 shadow-soft text-center space-y-2"
                    >
                      <div className="w-10 h-10 mx-auto rounded-xl bg-[#FFF1EB] dark:bg-[#FF783D]/15 text-[#FF783D] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-semibold">{cat.name}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold">اكتشف مدن الشرقية</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cities.slice(0, 8).map((city) => (
                  <button
                    key={city.id}
                    onClick={() => openCity(city.id)}
                    className={`card-hover text-right rounded-2xl p-5 text-white bg-gradient-to-br ${city.gradient} shadow-soft relative overflow-hidden`}
                  >
                    <h3 className="text-lg font-bold mb-1">{city.name}</h3>
                    <p className="text-xs text-white/80 line-clamp-2">{city.description}</p>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#FF783D]">
                      استكشف المدينة <ChevronLeft className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">مقترحات في الشرقية</h2>
                <button onClick={() => setPage('explore')} className="text-sm font-semibold text-[#FF783D]">عرض الكل</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {activeEvents.slice(0, 4).map((evt) => {
                  const city = cities.find((c) => c.id === evt.cityId);
                  return (
                    <div key={evt.id} className="card-hover bg-white dark:bg-[#142033] rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 shadow-soft flex flex-col">
                      <div className={`h-32 bg-gradient-to-br ${evt.gradient} p-3 flex items-start justify-between`}>
                        {evt.isDemo && (
                          <span className="text-[10px] font-bold bg-black/50 text-white px-2 py-1 rounded-full">بيانات تجريبية</span>
                        )}
                        <button
                          onClick={() => toggleFav(evt.id)}
                          className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30"
                        >
                          <Heart className={`w-4 h-4 ${favorites.includes(evt.id) ? 'fill-[#FF783D] text-[#FF783D]' : ''}`} />
                        </button>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-xs text-[#FF783D] font-semibold flex items-center gap-1 mb-1">
                            <MapPin className="w-3.5 h-3.5" /> {city?.name} • {evt.district}
                          </div>
                          <h3 className="font-bold text-sm leading-snug">{evt.title}</h3>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-black/5 dark:border-white/10">
                          <span className="text-xs font-bold">{evt.isFree ? 'مجاني' : `${evt.price} ر.س`}</span>
                          <button onClick={() => openDetail(evt.id)} className="text-xs font-semibold text-[#FF783D]">التفاصيل ←</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {page === 'explore' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h1 className="text-2xl font-bold">استكشاف وبحث في المنطقة الشرقية</h1>
              <button
                onClick={() => { setSelectedCityId('all'); setFilterCategory('all'); setFilterBudget('all'); setFilterAudience('all'); setSearchQuery(''); }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-white dark:bg-[#142033] border border-black/10 dark:border-white/10"
              >
                <RotateCcw className="w-3.5 h-3.5" /> إعادة ضبط الفلاتر
              </button>
            </div>

            <div className="bg-white dark:bg-[#142033] p-4 rounded-2xl shadow-soft grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بالاسم أو الحي أو المدينة..."
                className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none"
              />
              <select value={selectedCityId} onChange={(e) => setSelectedCityId(e.target.value)} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none">
                <option value="all">كل مدن الشرقية</option>
                {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none">
                <option value="all">كل التصنيفات</option>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={filterBudget} onChange={(e) => setFilterBudget(e.target.value)} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none">
                <option value="all">كل الأسعار</option>
                <option value="free">مجاني</option>
                <option value="under50">أقل من 50 ريال</option>
              </select>
              <select value={filterAudience} onChange={(e) => setFilterAudience(e.target.value)} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm outline-none">
                <option value="all">الجميع</option>
                <option value="family">مناسب للعائلات</option>
                <option value="kids">مناسب للأطفال</option>
              </select>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="bg-white dark:bg-[#142033] rounded-2xl p-10 text-center space-y-2">
                <Compass className="w-8 h-8 mx-auto text-[#FF783D]" />
                <p className="font-bold">لا توجد نتائج مطابقة حاليًا</p>
                <p className="text-xs opacity-70">جرّب تغيير الفلاتر أو أضف فعاليتك من صفحة «أضف فعاليتك».</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {filteredEvents.map((evt) => {
                  const city = cities.find((c) => c.id === evt.cityId);
                  return (
                    <div key={evt.id} className="bg-white dark:bg-[#142033] rounded-2xl overflow-hidden shadow-soft border border-black/5 dark:border-white/10 flex flex-col">
                      <div className={`h-28 bg-gradient-to-br ${evt.gradient} p-3 flex justify-between items-start`}>
                        {evt.isDemo && <span className="text-[10px] font-bold bg-black/50 text-white px-2 py-1 rounded-full">بيانات تجريبية</span>}
                      </div>
                      <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="text-xs text-[#FF783D] font-semibold">{city?.name} • {evt.district}</div>
                          <h3 className="font-bold mt-1">{evt.title}</h3>
                          <p className="text-xs opacity-70 mt-1 line-clamp-2">{evt.description}</p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/10">
                          <span className="text-xs font-bold">{evt.isFree ? 'مجاني' : `${evt.price} ر.س`}</span>
                          <button onClick={() => openDetail(evt.id)} className="text-xs font-semibold text-[#FF783D]">عرض التفاصيل</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {page === 'city' && currentCity && (
          <section className="space-y-6">
            <div className={`rounded-3xl p-8 text-white bg-gradient-to-br ${currentCity.gradient}`}>
              <button onClick={() => setPage('home')} className="text-xs underline mb-3 block opacity-80">العودة للرئيسية</button>
              <h1 className="text-3xl font-bold">{currentCity.name}</h1>
              <p className="text-white/85 mt-2">{currentCity.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {currentCity.highlights.map((h) => (
                  <span key={h} className="text-xs px-3 py-1 rounded-full bg-white/15">{h}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeEvents.filter((e) => e.cityId === currentCity.id).map((evt) => (
                <div key={evt.id} className="bg-white dark:bg-[#142033] p-5 rounded-2xl shadow-soft space-y-2">
                  {evt.isDemo && <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">بيانات تجريبية</span>}
                  <h3 className="font-bold">{evt.title}</h3>
                  <p className="text-xs opacity-75">{evt.description}</p>
                  <button onClick={() => openDetail(evt.id)} className="text-xs font-semibold text-[#FF783D] pt-2 block">عرض التفاصيل ←</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'detail' && selectedEvent && (
          <section className="max-w-4xl mx-auto bg-white dark:bg-[#142033] rounded-3xl overflow-hidden shadow-elevated">
            <div className={`h-52 bg-gradient-to-br ${selectedEvent.gradient} p-6 flex flex-col justify-between text-white`}>
              <button onClick={() => setPage('explore')} className="self-start text-xs px-3 py-1.5 rounded-full bg-black/30">← الرجوع</button>
              <div>
                {selectedEvent.isDemo && <span className="text-[10px] font-bold bg-[#FF783D] px-2.5 py-1 rounded-full mb-2 inline-block">بيانات تجريبية للمعاينة</span>}
                <h1 className="text-2xl sm:text-3xl font-bold">{selectedEvent.title}</h1>
              </div>
            </div>
            <div className="p-6 space-y-5">
              <p className="leading-relaxed opacity-85">{selectedEvent.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-white/5 flex items-center gap-2"><MapPin className="w-4 h-4 text-[#FF783D]" /> {cities.find((c) => c.id === selectedEvent.cityId)?.name} - {selectedEvent.district}</div>
                <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-white/5 flex items-center gap-2"><Clock className="w-4 h-4 text-[#FF783D]" /> {selectedEvent.hours}</div>
                <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-white/5 flex items-center gap-2"><Calendar className="w-4 h-4 text-[#FF783D]" /> آخر تحديث: {selectedEvent.updatedAt}</div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                {selectedEvent.mapsUrl && (
                  <a href={selectedEvent.mapsUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-xl bg-[#101B2B] dark:bg-[#FF783D] text-white text-sm font-semibold inline-flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" /> افتح في خرائط Google
                  </a>
                )}
                <button onClick={() => toggleFav(selectedEvent.id)} className="px-5 py-2.5 rounded-xl bg-[#F4F5F7] dark:bg-white/10 text-sm font-semibold inline-flex items-center gap-2">
                  <Heart className={`w-4 h-4 ${favorites.includes(selectedEvent.id) ? 'fill-[#FF783D] text-[#FF783D]' : ''}`} /> حفظ للمفضلة
                </button>
              </div>
            </div>
          </section>
        )}

        {page === 'wizard' && (
          <section className="max-w-3xl mx-auto bg-white dark:bg-[#142033] p-6 sm:p-8 rounded-3xl shadow-soft space-y-5">
            <h1 className="text-2xl font-bold">المساعد الذكي «وين نروح اليوم؟»</h1>
            <p className="text-sm opacity-75">اقتراحات مبنية على البيانات المتوفرة داخل المنصة فقط (بدون اختراع أماكن وهمية).</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={wizardCity} onChange={(e) => setWizardCity(e.target.value)} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm">
                <option value="all">أي مدينة بالشرقية</option>
                {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={wizardBudget} onChange={(e) => setWizardBudget(e.target.value)} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm">
                <option value="all">أي ميزانية</option>
                <option value="free">مجاني فقط</option>
                <option value="under50">أقل من 50 ريال</option>
              </select>
              <select value={wizardWho} onChange={(e) => setWizardWho(e.target.value)} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-3 py-2.5 text-sm">
                <option value="family">مع العائلة</option>
                <option value="kids">مع الأطفال</option>
                <option value="youth">طلعة شبابية</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button onClick={handleWizard} className="px-6 py-2.5 rounded-xl bg-[#FF783D] text-white font-semibold text-sm">اقترح لي</button>
              <button onClick={surpriseMe} className="px-6 py-2.5 rounded-xl bg-[#101B2B] dark:bg-white/10 text-white font-semibold text-sm">ما عندي فكرة، اختر لي أنت</button>
            </div>
            {wizardResults && (
              <div className="pt-4 space-y-2 border-t border-black/5 dark:border-white/10">
                {wizardResults.length === 0 ? (
                  <p className="text-sm opacity-75">لا توجد نتائج مطابقة تمامًا لهذا الاختيار حاليًا.</p>
                ) : wizardResults.map((r) => (
                  <button key={r.id} onClick={() => openDetail(r.id)} className="w-full text-right p-4 rounded-xl bg-[#F4F5F7] dark:bg-white/5 hover:opacity-90 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-sm">{r.title}</div>
                      <div className="text-xs opacity-70">{r.isFree ? 'مجاني' : `${r.price} ر.س`}</div>
                    </div>
                    <span className="text-[#FF783D] text-xs font-semibold">التفاصيل ←</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {page === 'organizer' && (
          <section className="max-w-2xl mx-auto bg-white dark:bg-[#142033] p-6 sm:p-8 rounded-3xl shadow-soft space-y-4">
            <h1 className="text-2xl font-bold">أضف فعاليتك</h1>
            <p className="text-sm opacity-75">تصل جميع الطلبات للمراجعة والموافقة من الإدارة قبل نشرها.</p>
            <form onSubmit={submitOrganizer} className="space-y-3">
              <input value={orgForm.name} onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })} placeholder="الاسم الكامل *" className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              <input value={orgForm.org} onChange={(e) => setOrgForm({ ...orgForm, org: e.target.value })} placeholder="اسم الجهة أو الشركة" className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="email" value={orgForm.email} onChange={(e) => setOrgForm({ ...orgForm, email: e.target.value })} placeholder="البريد الإلكتروني *" className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
                <input value={orgForm.phone} onChange={(e) => setOrgForm({ ...orgForm, phone: e.target.value })} placeholder="رقم التواصل" className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              </div>
              <input value={orgForm.title} onChange={(e) => setOrgForm({ ...orgForm, title: e.target.value })} placeholder="اسم الفعالية أو المكان *" className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select value={orgForm.cityId} onChange={(e) => setOrgForm({ ...orgForm, cityId: e.target.value })} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm">
                  {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input type="date" value={orgForm.date} onChange={(e) => setOrgForm({ ...orgForm, date: e.target.value })} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              </div>
              <textarea rows={3} value={orgForm.description} onChange={(e) => setOrgForm({ ...orgForm, description: e.target.value })} placeholder="وصف الفعالية *" className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              <button type="submit" className="w-full py-3 rounded-xl bg-[#FF783D] text-white font-semibold text-sm flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> إرسال الطلب للمراجعة
              </button>
            </form>
          </section>
        )}

        {page === 'feedback' && (
          <section className="max-w-2xl mx-auto bg-white dark:bg-[#142033] p-6 sm:p-8 rounded-3xl shadow-soft space-y-4">
            <h1 className="text-2xl font-bold">شاركنا رأيك وساعدنا نطور وين نروح؟</h1>
            <form onSubmit={submitFeedback} className="space-y-3">
              <select value={fbForm.type} onChange={(e) => setFbForm({ ...fbForm, type: e.target.value })} className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm">
                <option value="suggestion">اقتراح تطوير</option>
                <option value="bug">الإبلاغ عن خطأ</option>
                <option value="new_city_or_activity">اقتراح مدينة أو نشاط جديد</option>
                <option value="waitlist">الاشتراك في قائمة المهتمين بالإطلاق</option>
              </select>
              <input type="email" value={fbForm.email} onChange={(e) => setFbForm({ ...fbForm, email: e.target.value })} placeholder="بريدك الإلكتروني (اختياري)" className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              <textarea rows={3} value={fbForm.message} onChange={(e) => setFbForm({ ...fbForm, message: e.target.value })} placeholder="اكتب رسالتك أو اقتراحك..." className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
              {fbForm.type === 'waitlist' && (
                <label className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={fbForm.consent} onChange={(e) => setFbForm({ ...fbForm, consent: e.target.checked })} />
                  أوافق على استقبال التحديثات الخاصة بإطلاق منصة وين نروح؟
                </label>
              )}
              <button type="submit" className="w-full py-3 rounded-xl bg-[#101B2B] dark:bg-[#FF783D] text-white font-semibold text-sm">إرسال</button>
            </form>
          </section>
        )}

        {page === 'admin' && (
          <section className="max-w-4xl mx-auto bg-white dark:bg-[#142033] p-6 sm:p-8 rounded-3xl shadow-soft space-y-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#FF783D]" />
              <h1 className="text-2xl font-bold">لوحة تحكم الإدارة</h1>
            </div>
            {!adminUnlocked ? (
              <div className="space-y-3 max-w-sm">
                <p className="text-xs opacity-75">في النسخة التجريبية المحلية، أدخل رمز المعاينة (<code>demo2026</code>). في الإنتاج يتم ربطها بمصادقة Cloudflare Worker وJWT.</p>
                <input
                  type="password"
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder="رمز الدخول"
                  className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm"
                />
                <button
                  onClick={() => {
                    if (adminPin === 'demo2026') { setAdminUnlocked(true); showToast('تم فتح لوحة المعاينة'); }
                    else showToast('الرمز غير صحيح');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#101B2B] dark:bg-[#FF783D] text-white text-sm font-semibold flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" /> دخول
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-white/5"><div className="text-2xl font-bold">{events.length}</div><div className="text-xs opacity-70">الأنشطة</div></div>
                  <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-white/5"><div className="text-2xl font-bold">{cities.length}</div><div className="text-xs opacity-70">مدن الشرقية</div></div>
                  <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-white/5"><div className="text-2xl font-bold">{requests.length}</div><div className="text-xs opacity-70">طلبات المنظمين</div></div>
                  <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-white/5"><div className="text-2xl font-bold">{feedbacks.length}</div><div className="text-xs opacity-70">الملاحظات</div></div>
                </div>

                <form onSubmit={addAdminEvent} className="space-y-3 border-t border-black/5 dark:border-white/10 pt-5">
                  <h2 className="font-bold">إضافة فعالية أو مكان جديد</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} placeholder="اسم الفعالية / المكان *" className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
                    <select value={newEvent.cityId} onChange={(e) => setNewEvent({ ...newEvent, cityId: e.target.value })} className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm">
                      {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <input value={newEvent.district} onChange={(e) => setNewEvent({ ...newEvent, district: e.target.value })} placeholder="الحي" className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
                    <input type="number" min="0" value={newEvent.price} onChange={(e) => setNewEvent({ ...newEvent, price: e.target.value })} placeholder="السعر (0 للمجاني)" className="rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
                  </div>
                  <textarea rows={2} value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} placeholder="وصف واضح *" className="w-full rounded-xl bg-[#F4F5F7] dark:bg-white/10 px-4 py-2.5 text-sm" />
                  <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#FF783D] text-white text-sm font-semibold flex items-center gap-2">
                    <Plus className="w-4 h-4" /> نشر الآن
                  </button>
                </form>

                <div className="space-y-2">
                  <h2 className="font-bold">إدارة المحتوى المنشور</h2>
                  {events.map((e) => (
                    <div key={e.id} className="flex items-center justify-between p-3 rounded-xl bg-[#F4F5F7] dark:bg-white/5 text-sm">
                      <span>{e.title} {e.isDemo && <em className="text-xs opacity-60">(تجريبي)</em>}</span>
                      <button onClick={() => setEvents((prev) => prev.filter((x) => x.id !== e.id))} className="text-red-500 p-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="mt-16 border-t border-black/5 dark:border-white/10 bg-white dark:bg-[#101B2B] py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs opacity-80">
          <div>© {new Date().getFullYear()} وين نروح؟ | WAYN NROOH — افتتاح تجريبي (BETA) • المنطقة الشرقية</div>
          <div className="flex flex-wrap gap-4">
            {['من نحن', 'سياسة الخصوصية', 'شروط الاستخدام', 'سياسة الإعلانات'].map((t) => (
              <button key={t} onClick={() => setLegalModal(t)} className="hover:text-[#FF783D]">{t}</button>
            ))}
          </div>
        </div>
      </footer>

      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#142033] max-w-lg w-full rounded-2xl p-6 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">{legalModal}</h3>
              <button onClick={() => setLegalModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              هذا نص قانوني أولي خاص بالنسخة التجريبية (BETA) لمنصة «وين نروح؟ | WAYN NROOH» المخصصة للمنطقة الشرقية، ويجب مراجعته واعتماده قانونيًا قبل الإطلاق التجاري الرسمي.
            </p>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 left-5 z-50 bg-[#101B2B] text-white dark:bg-[#FF783D] px-4 py-2.5 rounded-xl text-sm shadow-elevated">
          {toast}
        </div>
      )}
    </div>
  );
}
