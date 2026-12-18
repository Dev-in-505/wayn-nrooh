import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, MapPin, Heart, Sun, Moon, Sparkles, Compass, ChevronLeft,
  Users, Baby, Waves, Utensils, ShoppingBag, Trophy, Landmark, Gift,
  Map as MapIcon, Trees, ExternalLink, RotateCcw, Lock, Info, Calendar,
  Clock, ShieldCheck, LogOut
} from 'lucide-react';

const CITIES = [
  { id: 'dammam', name: 'الدمام', desc: 'واجهات بحرية رحبة وحدائق عائلية ومراكز حيوية.', grad: 'from-[#0D1E33] via-[#183354] to-[#244E7A]', spots: ['كورنيش الدمام', 'جزيرة المرجان', 'منتزه الملك فهد'] },
  { id: 'khobar', name: 'الخبر', desc: 'إطلالات بحرية، مقاهي مختصة، وأجواء عصرية راقية.', grad: 'from-[#0F2027] via-[#1F3A45] to-[#2B5668]', spots: ['كورنيش الخبر', 'أجدان ووك', 'شاطئ نصف القمر'] },
  { id: 'dhahran', name: 'الظهران', desc: 'مركز الثقافة والفنون والتجارب المعرفية والتسوق.', grad: 'from-[#141E30] via-[#223952] to-[#1A2940]', spots: ['إثراء', 'حديقة الظهران', 'مول الظهران'] },
  { id: 'jubail', name: 'الجبيل', desc: 'شواطئ هادئة، واجهات منظمة ومتنزهات عائلية.', grad: 'from-[#0B2239] via-[#143B60] to-[#1D5A85]', spots: ['واجهة الفناتير', 'شاطئ النخيل', 'جلمودة'] },
  { id: 'ahsa', name: 'الأحساء', desc: 'واحة النخيل التاريخية والأسواق التراثية الأصيلة.', grad: 'from-[#221D1A] via-[#3F3126] to-[#634832]', spots: ['سوق القيصرية', 'جبل القارة', 'واحة الأحساء'] },
  { id: 'qatif', name: 'القطيف', desc: 'تاريخ عريق وأسواق شعبية وإطلالات بحرية جميلة.', grad: 'from-[#101B2B] via-[#213B52] to-[#305673]', spots: ['كورنيش القطيف', 'القلعة', 'سوق الخميس'] },
  { id: 'ras_tanura', name: 'رأس تنورة', desc: 'شواطئ هادئة مثالية للاسترخاء والعائلات.', grad: 'from-[#0E2433] via-[#1B4A68] to-[#276F9B]', spots: ['كورنيش رأس تنورة', 'الشاطئ العام'] },
  { id: 'buqayq', name: 'بقيق', desc: 'واحة تجمع بين الطابع التراثي والأجواء الصحراوية.', grad: 'from-[#1E2022] via-[#38322C] to-[#54493E]', spots: ['المتنزهات المحلية'] },
  { id: 'khafji', name: 'الخفجي', desc: 'واجهة بحرية جميلة وأجواء ساحلية هادئة.', grad: 'from-[#102538] via-[#1F4463] to-[#2E628A]', spots: ['كورنيش الخفجي'] },
  { id: 'hafar', name: 'حفر الباطن', desc: 'ربيع الشرقية وأسواق نشطة وتجارب برية مميزة.', grad: 'from-[#232526] via-[#3E3A32] to-[#5C5546]', spots: ['سوق القيصرية الشعبي', 'البر'] },
  { id: 'nairiyah', name: 'النعيرية', desc: 'وجهة الكشتات والمخيمات الربيعية والتراثية.', grad: 'from-[#1B2228] via-[#3B3A30] to-[#5A5643]', spots: ['مخيمات الربيع', 'السوق الشعبي'] },
];

const CATEGORIES = [
  { id: 'events', name: 'فعاليات ومهرجانات', icon: Sparkles },
  { id: 'beaches', name: 'شواطئ وكورنيش', icon: Waves },
  { id: 'parks', name: 'حدائق ومتنزهات', icon: Trees },
  { id: 'dining', name: 'مطاعم ومقاهي', icon: Utensils },
  { id: 'shopping', name: 'أسواق وتجارب', icon: ShoppingBag },
  { id: 'adventures', name: 'مغامرات', icon: Compass },
  { id: 'kids', name: 'للأطفال', icon: Baby },
  { id: 'family', name: 'عائلية', icon: Users },
  { id: 'sports', name: 'رياضة', icon: Trophy },
  { id: 'culture', name: 'ثقافة ومتاحف', icon: Landmark },
  { id: 'free', name: 'مجانية', icon: Gift },
  { id: 'tours', name: 'رحلات', icon: MapIcon },
];

const DEMO_PLACES = [
  {
    id: 'khobar-corniche',
    title: 'جولة الغروب على كورنيش الخبر وأجدان ووك',
    cityId: 'khobar',
    district: 'الواجهة البحرية',
    categoryId: 'beaches',
    price: 0,
    isFree: true,
    isFamily: true,
    isKids: true,
    hours: 'مفتوح 24 ساعة',
    desc: 'مسار بحري فاخر للمشي مع جلسات مفتوحة ومطاعم ومقاهي مطلة على الخليج، مثالي للعائلات والشباب.',
    mapsUrl: 'https://maps.google.com/?q=Khobar+Corniche',
    grad: 'from-[#0F2027] via-[#1F3A45] to-[#2B5668]',
  },
  {
    id: 'jubail-fanateer',
    title: 'أمسية عائلية في واجهة الفناتير البحرية',
    cityId: 'jubail',
    district: 'الفناتير',
    categoryId: 'family',
    price: 0,
    isFree: true,
    isFamily: true,
    isKids: true,
    hours: 'مفتوح 24 ساعة',
    desc: 'شاطئ رملي نظيف ومسارات مشي ومناطق ألعاب أطفال وجلسات عائلية هادئة بإطلالة بحرية ساحرة.',
    mapsUrl: 'https://maps.google.com/?q=Al+Fanateer+Beach+Jubail',
    grad: 'from-[#0B2239] via-[#143B60] to-[#1D5A85]',
  },
  {
    id: 'dhahran-ithra',
    title: 'تجربة ثقافية وفنية في مركز إثراء',
    cityId: 'dhahran',
    district: 'الظهران',
    categoryId: 'culture',
    price: 0,
    isFree: true,
    isFamily: true,
    isKids: true,
    hours: 'حسب الجدول الرسمي',
    desc: 'معارض فنية، مكتبة عالمية، وورش عمل إبداعية بتصميم معماري استثنائي يناسب جميع الأعمار.',
    mapsUrl: 'https://maps.google.com/?q=Ithra+Dhahran',
    grad: 'from-[#141E30] via-[#223952] to-[#1A2940]',
  },
  {
    id: 'ahsa-qaisariya',
    title: 'جولة تراثية في سوق القيصرية بالأحساء',
    cityId: 'ahsa',
    district: 'الهفوف',
    categoryId: 'shopping',
    price: 25,
    isFree: false,
    isFamily: true,
    isKids: true,
    hours: 'الصباح والمساء',
    desc: 'أحد أقدم الأسواق الشعبية في الشرقية، يجمع بين الحرف التقليدية والمقاهي والأطعمة الأصيلة.',
    mapsUrl: 'https://maps.google.com/?q=Qaisariya+Souq+Al+Ahsa',
    grad: 'from-[#221D1A] via-[#3F3126] to-[#634832]',
  },
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState('home');
  const [cityFilter, setCityFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [favs, setFavs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wn_favs') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('wn_favs', JSON.stringify(favs));
  }, [favs]);

  const filtered = useMemo(() => {
    return DEMO_PLACES.filter((p) => {
      if (cityFilter !== 'all' && p.cityId !== cityFilter) return false;
      if (catFilter !== 'all' && p.categoryId !== catFilter) return false;
      if (budgetFilter === 'free' && !p.isFree) return false;
      if (budgetFilter === 'under50' && p.price > 50) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const city = CITIES.find((c) => c.id === p.cityId)?.name || '';
        return (p.title + p.desc + p.district + city).toLowerCase().includes(q);
      }
      return true;
    });
  }, [cityFilter, catFilter, budgetFilter, query]);

  const toggleFav = (id) => {
    setFavs((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const surprise = () => {
    const pick = DEMO_PLACES[Math.floor(Math.random() * DEMO_PLACES.length)];
    setSelectedId(pick.id);
    setPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selected = DEMO_PLACES.find((p) => p.id === selectedId);
  const currentCity = CITIES.find((c) => c.id === cityFilter);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F5F6F8] text-[#0D1726] dark:bg-[#070D17] dark:text-white transition-colors duration-300">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#0B1422]/80 glass-panel border-b border-black/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button onClick={() => setPage('home')} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FF783D] to-[#E25417] flex items-center justify-center text-white shadow-lg shadow-[#FF783D]/30">
              <Compass className="w-5 h-5" />
            </div>
            <div className="text-right leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg">وين نروح؟</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#FF783D]/15 text-[#FF783D]">PRIVATE</span>
              </div>
              <div className="text-[10px] tracking-[0.2em] opacity-55 font-semibold">WAYN NROOH</div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            {[['home', 'الرئيسية'], ['explore', 'استكشاف'], ['cities', 'المدن الـ 11']].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setPage(id)}
                className={`px-4 py-2 rounded-xl transition ${page === id ? 'bg-[#0D1726] text-white dark:bg-[#FF783D]' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setDark((d) => !d)} className="p-2.5 rounded-xl bg-black/5 dark:bg-white/10 hover:opacity-80 transition" aria-label="تبديل المظهر">
              {dark ? <Sun className="w-4 h-4 text-[#FF9B6D]" /> : <Moon className="w-4 h-4" />}
            </button>
            <a href="/auth/logout" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-red-500/15 hover:text-red-500 text-xs font-semibold transition">
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">قفل الموقع</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-12">
        {page === 'home' && (
          <>
            <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0A1526] via-[#132640] to-[#070E1A] text-white p-7 sm:p-14 shadow-2xl border border-white/10">
              <div className="absolute -left-24 -top-24 w-96 h-96 rounded-full bg-[#FF783D]/20 blur-[90px] pointer-events-none" />
              <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-[#245A8E]/25 blur-[90px] pointer-events-none" />

              <div className="relative max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF9B6D]" />
                  نسخة خاصة ومحمية • المنطقة الشرقية
                </div>
                <h1 className="text-3xl sm:text-6xl font-bold leading-[1.2] tracking-tight">
                  اكتشف الشرقية <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#FF9B6D] to-[#FF783D]">بفخامة مختلفة</span>
                </h1>
                <p className="text-white/75 text-base sm:text-lg leading-relaxed max-w-2xl">
                  من كورنيش الخبر وواجهة الفناتير إلى إثراء وأسواق الأحساء.. خطّط لطلعتك بسهولة من مكان واحد أنيق وسريع.
                </p>

                <div className="bg-white/10 glass-panel border border-white/15 p-3 rounded-2xl grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="rounded-xl bg-[#0D1A2D]/80 text-white px-3.5 py-3 text-sm outline-none border border-white/10">
                    <option value="all">كل مدن الشرقية</option>
                    {CITIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-xl bg-[#0D1A2D]/80 text-white px-3.5 py-3 text-sm outline-none border border-white/10">
                    <option value="all">كل التصنيفات</option>
                    {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <select value={budgetFilter} onChange={(e) => setBudgetFilter(e.target.value)} className="rounded-xl bg-[#0D1A2D]/80 text-white px-3.5 py-3 text-sm outline-none border border-white/10">
                    <option value="all">أي ميزانية</option>
                    <option value="free">مجاني فقط</option>
                    <option value="under50">أقل من 50 ريال</option>
                  </select>
                  <button onClick={() => setPage('explore')} className="rounded-xl bg-gradient-to-l from-[#FF783D] to-[#E85B1E] text-white font-bold text-sm py-3 px-4 shadow-lg shadow-[#FF783D]/30 hover:opacity-95 transition flex items-center justify-center gap-2">
                    <Search className="w-4 h-4" />
                    استكشف الآن
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button onClick={surprise} className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold transition inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FF9B6D]" /> فاجئني بطلعة
                  </button>
                  <button onClick={() => setPage('cities')} className="px-5 py-2.5 rounded-xl bg-white text-[#0A1526] text-sm font-bold hover:opacity-90 transition">
                    تصفح المدن الـ 11
                  </button>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold">التصنيفات السريعة</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => { setCatFilter(cat.id); setPage('explore'); }}
                      className="luxury-card bg-white dark:bg-[#101B2B] p-4 rounded-2xl border border-black/5 dark:border-white/10 text-center space-y-2"
                    >
                      <div className="w-11 h-11 mx-auto rounded-xl bg-[#FF783D]/12 text-[#FF783D] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-semibold">{cat.name}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">وجهات مختارة</h2>
                <button onClick={() => setPage('explore')} className="text-sm font-semibold text-[#FF783D]">عرض الكل ←</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {DEMO_PLACES.map((p) => {
                  const city = CITIES.find((c) => c.id === p.cityId);
                  return (
                    <div key={p.id} className="luxury-card bg-white dark:bg-[#101B2B] rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 flex flex-col">
                      <div className={`h-36 bg-gradient-to-br ${p.grad} p-4 flex items-start justify-between`}>
                        <span className="text-[10px] font-bold bg-black/40 text-white px-2.5 py-1 rounded-full">معاينة</span>
                        <button onClick={() => toggleFav(p.id)} className="p-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition">
                          <Heart className={`w-4 h-4 ${favs.includes(p.id) ? 'fill-[#FF783D] text-[#FF783D]' : ''}`} />
                        </button>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="text-xs text-[#FF783D] font-semibold flex items-center gap-1 mb-1.5">
                            <MapPin className="w-3.5 h-3.5" /> {city?.name} • {p.district}
                          </div>
                          <h3 className="font-bold text-sm leading-snug">{p.title}</h3>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/10">
                          <span className="text-xs font-bold">{p.isFree ? 'مجاني' : `${p.price} ر.س`}</span>
                          <button onClick={() => { setSelectedId(p.id); setPage('detail'); }} className="text-xs font-semibold text-[#FF783D]">التفاصيل ←</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {page === 'cities' && (
          <section className="space-y-6">
            <h1 className="text-2xl font-bold">مدن المنطقة الشرقية (11 مدينة)</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CITIES.map((city) => (
                <button
                  key={city.id}
                  onClick={() => { setCityFilter(city.id); setPage('explore'); }}
                  className={`luxury-card text-right rounded-3xl p-6 text-white bg-gradient-to-br ${city.grad} border border-white/10`}
                >
                  <h2 className="text-xl font-bold mb-1.5">{city.name}</h2>
                  <p className="text-xs text-white/80 leading-relaxed">{city.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {city.spots.map((s) => (
                      <span key={s} className="text-[11px] px-2.5 py-1 rounded-full bg-white/15">{s}</span>
                    ))}
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#FF9B6D]">
                    استكشف {city.name} <ChevronLeft className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {page === 'explore' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h1 className="text-2xl font-bold">{currentCity ? `استكشف ${currentCity.name}` : 'استكشاف وبحث'}</h1>
              <button onClick={() => { setCityFilter('all'); setCatFilter('all'); setBudgetFilter('all'); setQuery(''); }} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-white dark:bg-[#101B2B] border border-black/10 dark:border-white/10">
                <RotateCcw className="w-3.5 h-3.5" /> إعادة ضبط الفلاتر
              </button>
            </div>
            <div className="bg-white dark:bg-[#101B2B] p-4 rounded-2xl border border-black/5 dark:border-white/10 grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث بالاسم أو المدينة..." className="rounded-xl bg-black/5 dark:bg-white/10 px-3.5 py-2.5 text-sm outline-none" />
              <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="rounded-xl bg-black/5 dark:bg-white/10 px-3.5 py-2.5 text-sm outline-none">
                <option value="all">كل المدن</option>
                {CITIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-xl bg-black/5 dark:bg-white/10 px-3.5 py-2.5 text-sm outline-none">
                <option value="all">كل التصنيفات</option>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={budgetFilter} onChange={(e) => setBudgetFilter(e.target.value)} className="rounded-xl bg-black/5 dark:bg-white/10 px-3.5 py-2.5 text-sm outline-none">
                <option value="all">كل الأسعار</option>
                <option value="free">مجاني</option>
                <option value="under50">أقل من 50 ريال</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filtered.map((p) => (
                <div key={p.id} className="luxury-card bg-white dark:bg-[#101B2B] p-5 rounded-3xl border border-black/5 dark:border-white/10 space-y-3">
                  <div className="text-xs text-[#FF783D] font-semibold">{CITIES.find((c) => c.id === p.cityId)?.name} • {p.district}</div>
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="text-xs opacity-75 leading-relaxed">{p.desc}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xs font-bold">{p.isFree ? 'مجاني' : `${p.price} ر.س`}</span>
                    <button onClick={() => { setSelectedId(p.id); setPage('detail'); }} className="text-xs font-semibold text-[#FF783D]">التفاصيل ←</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'detail' && selected && (
          <section className="max-w-3xl mx-auto bg-white dark:bg-[#101B2B] rounded-[2rem] overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl">
            <div className={`h-56 bg-gradient-to-br ${selected.grad} p-6 flex flex-col justify-between text-white`}>
              <button onClick={() => setPage('home')} className="self-start text-xs px-3.5 py-1.5 rounded-full bg-black/35">← الرجوع</button>
              <h1 className="text-2xl sm:text-3xl font-bold">{selected.title}</h1>
            </div>
            <div className="p-7 space-y-5">
              <p className="leading-relaxed opacity-85">{selected.desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-xl bg-black/5 dark:bg-white/5 flex items-center gap-2"><MapPin className="w-4 h-4 text-[#FF783D]" /> {CITIES.find((c) => c.id === selected.cityId)?.name} — {selected.district}</div>
                <div className="p-3.5 rounded-xl bg-black/5 dark:bg-white/5 flex items-center gap-2"><Clock className="w-4 h-4 text-[#FF783D]" /> {selected.hours}</div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={selected.mapsUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl bg-gradient-to-l from-[#FF783D] to-[#E85B1E] text-white text-sm font-bold inline-flex items-center gap-2">
                  <ExternalLink className="w-4 h-4" /> فتح في خرائط Google
                </a>
                <button onClick={() => toggleFav(selected.id)} className="px-5 py-3 rounded-xl bg-black/5 dark:bg-white/10 text-sm font-semibold inline-flex items-center gap-2">
                  <Heart className={`w-4 h-4 ${favs.includes(selected.id) ? 'fill-[#FF783D] text-[#FF783D]' : ''}`} /> حفظ للمفضلة
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-16 border-t border-black/5 dark:border-white/10 py-8 px-4 text-center text-xs opacity-65">
        <div className="inline-flex items-center gap-1.5 mb-2"><Lock className="w-3.5 h-3.5 text-[#FF783D]" /> منصة خاصة محمية بكلمة سر • © {new Date().getFullYear()} وين نروح؟ | WAYN NROOH</div>
        <div className="flex items-center justify-center gap-1"><Info className="w-3.5 h-3.5" /> المنطقة الشرقية فقط</div>
      </footer>
    </div>
  );
}