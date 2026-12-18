import React, { useEffect, useMemo, useState } from 'react';
import {
  Award, BookOpen, Briefcase, Calendar, Check, Copy, Download, FileText,
  FolderOpen, GraduationCap, Lock, LogOut, Mail, Menu, Moon, Newspaper,
  Printer, Search, ShieldCheck, Sparkles, Sun, Upload, User, X
} from 'lucide-react';
import type {
  AchievementItem, ContactMessage, CourseItem, EvidenceItem, NewsItem, PlanItem,
  PortfolioSectionItem, RouteId, SiteData
} from './types';

const INITIAL_DATA: SiteData = {
  profile: {
    fullName: '[الاسم الكامل]',
    roleTitle: 'معلم',
    specialty: '[التخصص]',
    qualification: '[المؤهل العلمي]',
    organization: 'وزارة التعليم — المملكة العربية السعودية',
    school: '[اسم المدرسة]',
    educationDept: '[الإدارة التعليمية]',
    yearsOfService: '[سنوات الخبرة]',
    bio: 'معلم يسعى إلى رفع جودة نواتج التعلم وتصميم بيئة صفية محفزة تجمع بين الدقة التربوية والتوظيف المسؤول للتقنية.',
    avatarUrl: '',
    cvFileUrl: '',
    email: '[البريد الإلكتروني]',
    socialLinks: [],
    experiences: [],
    softSkills: [],
    techSkills: [],
    certifications: [],
    committees: [],
    responsibilities: [],
  },
  settings: {
    darkMode: false,
    sectionsVisible: {
      cv: true,
      portfolio: true,
      practice: true,
      plans: true,
      courses: true,
      achievements: true,
      news: true,
      contact: true,
    },
    stats: {
      experienceYears: '[سنوات الخبرة]',
      coursesCount: '0',
      achievementsCount: '0',
      initiativesCount: '0',
    },
  },
  portfolioSections: [
    { key: 'intro', title: '1. المقدمة والتعريف المهني', summary: 'أضف تعريفًا مختصرًا بمسيرتك المهنية من لوحة التحكم.' },
    { key: 'vision', title: '2. الرؤية والرسالة المهنية', summary: 'حدد رؤيتك ورسالتك التعليمية.' },
    { key: 'goals', title: '3. الأهداف المهنية', summary: 'أهداف مرحلية قابلة للقياس.' },
    { key: 'philosophy', title: '4. فلسفة التعليم والتعلم', summary: 'منهجك في بناء الفهم العميق لدى الطلاب.' },
    { key: 'evidence', title: '5. الشواهد والأدلة المهنية', summary: 'معرض الشواهد والملفات المرفقة.' },
    { key: 'achievements', title: '6. الإنجازات التعليمية', summary: 'أبرز النتائج والأثر المتحقق.' },
    { key: 'thanks', title: '7. شهادات الشكر والتقدير', summary: 'خطابات الشكر والاعتمادات.' },
    { key: 'courses', title: '8. الدورات التدريبية', summary: 'البرامج التدريبية المعتمدة.' },
    { key: 'community', title: '9. المشاركات المجتمعية والمدرسية', summary: 'الشراكات والمشاركات المدرسية.' },
    { key: 'initiatives', title: '10. المبادرات التعليمية', summary: 'المبادرات النوعية المنفذة.' },
    { key: 'works', title: '11. الأعمال والأنشطة', summary: 'أوراق العمل والأنشطة الصفية.' },
    { key: 'cpd', title: '12. التطوير المهني المستمر', summary: 'خطة النمو المهني السنوية.' },
    { key: 'reflection', title: '13. التأمل الذاتي والتقييم المهني', summary: 'مراجعة الأداء واستخلاص الدروس.' },
    { key: 'future', title: '14. الخطط المستقبلية', summary: 'التوجهات القادمة للعام الدراسي.' },
  ],
  evidence: [],
  practices: [
    { id: 'p1', title: 'استراتيجيات التدريس', summary: 'تنويع المداخل التدريسية وفق طبيعة الدرس.', details: 'أضف تفاصيل التطبيق من لوحة التحكم.' },
    { id: 'p2', title: 'التعلم النشط', summary: 'إشراك الطلاب في الاستقصاء والحوار.', details: 'أضف أمثلة صفية من لوحة التحكم.' },
    { id: 'p3', title: 'إدارة البيئة الصفية', summary: 'نظام واضح للانضباط الإيجابي والتعاون.', details: 'أضف قواعد البيئة الصفية.' },
    { id: 'p4', title: 'التخطيط للدروس', summary: 'مواءمة الأنشطة مع نواتج التعلم.', details: 'أضف نماذج التخطيط.' },
    { id: 'p5', title: 'الأهداف التعليمية', summary: 'صياغة أهداف قابلة للقياس والتحقق.', details: 'أضف معايير الصياغة.' },
    { id: 'p6', title: 'أساليب التقويم', summary: 'تقويم تكويني وختامي متنوع.', details: 'أضف أدوات التقويم.' },
    { id: 'p7', title: 'قياس نواتج التعلم', summary: 'تحليل المؤشرات لمتابعة التحسن.', details: 'أضف آلية التحليل.' },
    { id: 'p8', title: 'معالجة الفاقد التعليمي', summary: 'خطط دعم مبكرة للطلاب المتعثرين.', details: 'أضف خطوات المعالجة.' },
    { id: 'p9', title: 'مراعاة الفروق الفردية', summary: 'تدرج المهام وتعدد مصادر التعلم.', details: 'أضف أمثلة التمايز.' },
    { id: 'p10', title: 'توظيف التقنية في التعليم', summary: 'استخدام تقني يخدم الهدف التربوي.', details: 'أضف الأدوات المعتمدة.' },
    { id: 'p11', title: 'المنصات والأدوات التعليمية', summary: 'تنظيم المحتوى والواجبات رقميًا.', details: 'أضف المنصات المستخدمة.' },
    { id: 'p12', title: 'تحفيز الطلاب وتعزيز مشاركتهم', summary: 'تعزيز الثقة والدافعية الذاتية.', details: 'أضف أساليب التحفيز.' },
  ],
  plans: [],
  courses: [],
  achievements: [],
  news: [],
};

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'cv', label: 'السيرة الذاتية' },
  { id: 'portfolio', label: 'ملف الإنجاز' },
  { id: 'practice', label: 'العمل التعليمي' },
  { id: 'plans', label: 'الخطط والأعمال' },
  { id: 'courses', label: 'الدورات' },
  { id: 'achievements', label: 'الإنجازات' },
  { id: 'news', label: 'الأخبار' },
  { id: 'contact', label: 'التواصل' },
];

export default function App() {
  const [data, setData] = useState<SiteData>(INITIAL_DATA);
  const [route, setRoute] = useState<RouteId>('home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState('');
  const [previewItem, setPreviewItem] = useState<{ title: string; url: string; kind?: string } | null>(null);

  // فلاتر وبحث
  const [evidenceSearch, setEvidenceSearch] = useState('');
  const [evidenceSection, setEvidenceSection] = useState('all');
  const [planType, setPlanType] = useState('all');
  const [courseQuery, setCourseQuery] = useState('');
  const [achievementCat, setAchievementCat] = useState('all');

  // نموذج التواصل
  const [msgForm, setMsgForm] = useState({ senderName: '', senderEmail: '', subject: '', body: '' });

  // لوحة التحكم
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
  const [adminTab, setAdminTab] = useState<'profile' | 'portfolio' | 'items' | 'messages' | 'settings'>('profile');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadSection, setUploadSection] = useState('evidence');

  const notify = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', data.settings.darkMode);
  }, [data.settings.darkMode]);

  useEffect(() => {
    fetch('/api/site')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data) setData((prev) => ({ ...prev, ...res.data }));
      })
      .catch(() => {});

    fetch('/api/auth/session')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.authenticated) setIsAdminAuth(true);
      })
      .catch(() => {});
  }, []);

  const loadMessages = async () => {
    const r = await fetch('/api/admin/messages');
    if (r.ok) {
      const res = await r.json();
      setMessages(res.messages || []);
    }
  };

  useEffect(() => {
    if (isAdminAuth && route === 'admin') loadMessages();
  }, [isAdminAuth, route]);

  const saveSiteData = async (next: SiteData) => {
    setData(next);
    const r = await fetch('/api/admin/site', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(next),
    });
    if (r.ok) notify('تم حفظ التعديلات ونشرها.');
    else notify('تعذر الحفظ على الخادم؛ تحقق من تسجيل الدخول.');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: loginPassword }),
    });
    if (r.ok) {
      setIsAdminAuth(true);
      setLoginPassword('');
      notify('تم تسجيل الدخول بنجاح.');
      loadMessages();
    } else {
      const err = await r.json().catch(() => ({}));
      notify(err.error || 'فشل تسجيل الدخول.');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setIsAdminAuth(false);
    notify('تم تسجيل الخروج.');
  };

  const handleUpload = async (file: File | null, target: 'avatar' | 'cv' | 'evidence') => {
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', uploadTitle || file.name);
    fd.append('sectionKey', uploadSection);

    const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      notify(err.error || 'فشل رفع الملف.');
      return;
    }
    const res = await r.json();
    if (target === 'avatar') {
      await saveSiteData({ ...data, profile: { ...data.profile, avatarUrl: res.url } });
    } else if (target === 'cv') {
      await saveSiteData({ ...data, profile: { ...data.profile, cvFileUrl: res.url } });
    } else {
      const item: EvidenceItem = {
        id: res.id,
        title: uploadTitle || file.name,
        sectionKey: uploadSection,
        date: new Date().toISOString().slice(0, 10),
        kind: file.type === 'application/pdf' ? 'pdf' : 'image',
        url: res.url,
        notes: '',
        isPublic: true,
      };
      await saveSiteData({ ...data, evidence: [item, ...data.evidence] });
    }
    setUploadTitle('');
  };

  const sendContactMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msgForm),
    });
    if (r.ok) {
      setMsgForm({ senderName: '', senderEmail: '', subject: '', body: '' });
      notify('تم إرسال رسالتك بنجاح.');
    } else {
      const err = await r.json().catch(() => ({}));
      notify(err.error || 'تعذر إرسال الرسالة.');
    }
  };

  const filteredEvidence = useMemo(
    () =>
      data.evidence.filter((ev) => {
        if (!ev.isPublic && !isAdminAuth) return false;
        if (evidenceSection !== 'all' && ev.sectionKey !== evidenceSection) return false;
        if (evidenceSearch.trim() && !ev.title.includes(evidenceSearch.trim())) return false;
        return true;
      }),
    [data.evidence, evidenceSection, evidenceSearch, isAdminAuth]
  );

  const filteredPlans = useMemo(
    () => data.plans.filter((p) => (planType === 'all' ? true : p.type === planType)),
    [data.plans, planType]
  );

  const filteredCourses = useMemo(
    () =>
      data.courses.filter((c) =>
        courseQuery.trim()
          ? (c.title + c.provider + c.category).toLowerCase().includes(courseQuery.trim().toLowerCase())
          : true
      ),
    [data.courses, courseQuery]
  );

  const filteredAchievements = useMemo(
    () => data.achievements.filter((a) => (achievementCat === 'all' ? true : a.category === achievementCat)),
    [data.achievements, achievementCat]
  );

  const visibleNav = NAV_ITEMS.filter(
    (n) => n.id === 'home' || data.settings.sectionsVisible[n.id as keyof SiteData['settings']['sectionsVisible']]
  );

  const copyEmail = async () => {
    if (data.profile.email.startsWith('[')) {
      notify('أضف البريد الإلكتروني الفعلي من لوحة التحكم أولًا.');
      return;
    }
    await navigator.clipboard.writeText(data.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F6F7F9] text-[#0D1B2A] dark:bg-[#08111E] dark:text-slate-100">
      {/* مؤشر تقدم التمرير */}
      <div className="no-print fixed top-0 right-0 left-0 h-1 z-50 bg-transparent">
        <div className="h-full bg-[#C69C2E] transition-all duration-150" style={{ width: `${scrollPct}%` }} />
      </div>

      {/* ترويسة الطباعة الرسمية A4 */}
      <div className="print-only-header border-b-2 border-[#0D1B2A] pb-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold">{data.profile.fullName}</h1>
            <p className="text-sm">{data.profile.roleTitle} — {data.profile.specialty}</p>
            <p className="text-xs">{data.profile.school} | {data.profile.educationDept}</p>
          </div>
          <div className="text-left text-xs">
            <div>{data.profile.organization}</div>
            <div>{data.profile.email}</div>
          </div>
        </div>
      </div>

      {/* الشريط العلوي */}
      <header className="no-print sticky top-0 z-40 bg-white/90 dark:bg-[#0D1B2A]/90 backdrop-blur border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button onClick={() => setRoute('home')} className="flex items-center gap-3 text-right">
            <div className="w-10 h-10 rounded-xl bg-[#0D1B2A] text-[#E5C158] flex items-center justify-center font-bold border border-[#C69C2E]/40">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base leading-tight">{data.profile.fullName}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{data.profile.roleTitle} • {data.profile.specialty}</div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 text-xs font-medium">
            {visibleNav.map((item) => (
              <button
                key={item.id}
                onClick={() => setRoute(item.id)}
                className={`px-3 py-2 rounded-lg transition ${
                  route === item.id
                    ? 'bg-[#0D1B2A] text-[#E5C158] dark:bg-[#C69C2E] dark:text-[#0D1B2A] font-semibold'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => setRoute('admin')}
              className={`px-3 py-2 rounded-lg inline-flex items-center gap-1 ${
                route === 'admin' ? 'bg-[#C69C2E] text-[#0D1B2A] font-semibold' : 'text-[#9A7416] dark:text-[#E5C158] hover:bg-amber-50 dark:hover:bg-slate-800'
              }`}
            >
              <Lock className="w-3.5 h-3.5" /> الإدارة
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Printer className="w-3.5 h-3.5" /> طباعة A4
            </button>
            <button
              onClick={() =>
                setData((d) => ({ ...d, settings: { ...d.settings, darkMode: !d.settings.darkMode } }))
              }
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
              aria-label="تبديل الوضع الليلي"
            >
              {data.settings.darkMode ? <Sun className="w-4 h-4 text-[#E5C158]" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setMobileMenu((m) => !m)} className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700">
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B2A] p-3 grid grid-cols-2 gap-2 text-xs">
            {visibleNav.map((item) => (
              <button
                key={item.id}
                onClick={() => { setRoute(item.id); setMobileMenu(false); }}
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-right font-medium"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { setRoute('admin'); setMobileMenu(false); }}
              className="p-2.5 rounded-lg bg-[#C69C2E]/20 text-[#9A7416] dark:text-[#E5C158] text-right font-semibold"
            >
              لوحة الإدارة
            </button>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {route === 'home' && (
          <>
            <section className="rounded-3xl bg-gradient-to-br from-[#0D1B2A] via-[#132942] to-[#09131F] text-white p-7 sm:p-12 border border-[#C69C2E]/30 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C69C2E]/15 border border-[#C69C2E]/40 text-[#E5C158] text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" /> الهوية المهنية الرقمية • {data.profile.organization}
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-bold leading-tight">{data.profile.fullName}</h1>
                  <p className="text-base sm:text-lg text-[#E5C158] font-medium">
                    {data.profile.roleTitle} — {data.profile.specialty} • {data.profile.school} ({data.profile.educationDept})
                  </p>
                  <p className="text-slate-200/90 leading-relaxed max-w-2xl">{data.profile.bio}</p>
                  <div className="flex flex-wrap gap-3 pt-2 no-print">
                    <button onClick={() => setRoute('portfolio')} className="px-5 py-3 rounded-xl bg-[#C69C2E] text-[#0D1B2A] font-bold text-sm hover:bg-[#D5AE43] transition">
                      استعرض ملف الإنجاز
                    </button>
                    {data.profile.cvFileUrl ? (
                      <a href={data.profile.cvFileUrl} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-sm font-semibold inline-flex items-center gap-2">
                        <Download className="w-4 h-4" /> تحميل السيرة الذاتية
                      </a>
                    ) : (
                      <button onClick={() => setRoute('cv')} className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-sm font-semibold inline-flex items-center gap-2">
                        <FileText className="w-4 h-4" /> السيرة الذاتية
                      </button>
                    )}
                    <button onClick={() => setRoute('contact')} className="px-5 py-3 rounded-xl border border-[#C69C2E]/50 text-[#E5C158] text-sm font-semibold">
                      تواصل معي
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl border-2 border-[#C69C2E]/50 bg-white/5 flex items-center justify-center overflow-hidden">
                    {data.profile.avatarUrl ? (
                      <img src={data.profile.avatarUrl} alt={data.profile.fullName} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center p-4 text-slate-300 text-xs space-y-2">
                        <User className="w-10 h-10 mx-auto text-[#E5C158]" />
                        <div>صورة شخصية اختيارية (تُضاف من لوحة الإدارة)</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* بطاقات إحصائية */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['سنوات الخبرة', data.settings.stats.experienceYears],
                ['الدورات التدريبية', data.settings.stats.coursesCount],
                ['الإنجازات', data.settings.stats.achievementsCount],
                ['المبادرات والمشاركات', data.settings.stats.initiativesCount],
              ].map(([label, val]) => (
                <div key={label} className="card-elevated bg-white dark:bg-[#0D1B2A] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800">
                  <div className="text-2xl sm:text-3xl font-bold text-[#0D1B2A] dark:text-[#E5C158]">{val}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</div>
                </div>
              ))}
            </section>

            {/* أبرز الإنجازات وآخر الأخبار */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#0D1B2A] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold flex items-center gap-2"><Award className="w-5 h-5 text-[#C69C2E]" /> أبرز الإنجازات</h2>
                  <button onClick={() => setRoute('achievements')} className="text-xs text-[#9A7416] dark:text-[#E5C158] font-semibold">عرض الكل</button>
                </div>
                {data.achievements.length === 0 ? (
                  <p className="text-sm text-slate-500">لا توجد إنجازات مسجلة بعد. يمكنك إضافتها من لوحة التحكم.</p>
                ) : (
                  data.achievements.slice(0, 3).map((a) => (
                    <div key={a.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                      <div className="font-semibold text-sm">{a.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{a.date} • {a.organizer || 'جهة منظمة'}</div>
                    </div>
                  ))
                )}
              </div>

              <div className="bg-white dark:bg-[#0D1B2A] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold flex items-center gap-2"><Newspaper className="w-5 h-5 text-[#C69C2E]" /> آخر الأخبار والأنشطة</h2>
                  <button onClick={() => setRoute('news')} className="text-xs text-[#9A7416] dark:text-[#E5C158] font-semibold">عرض الكل</button>
                </div>
                {data.news.length === 0 ? (
                  <p className="text-sm text-slate-500">لا توجد أخبار منشورة حاليًا.</p>
                ) : (
                  data.news.slice(0, 3).map((n) => (
                    <div key={n.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                      <div className="font-semibold text-sm">{n.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{n.date}</div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </>
        )}

        {route === 'cv' && (
          <section className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 space-y-8">
            <div className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-5">
              <div>
                <h1 className="text-2xl font-bold">الملف الشخصي والسيرة الذاتية</h1>
                <p className="text-sm text-slate-500 mt-1">البيانات المهنية القابلة للتحديث المباشر من لوحة التحكم.</p>
              </div>
              <button onClick={() => window.print()} className="no-print px-4 py-2.5 rounded-xl bg-[#0D1B2A] text-[#E5C158] text-xs font-bold inline-flex items-center gap-2">
                <Printer className="w-4 h-4" /> تصدير / طباعة PDF (A4)
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              {[
                ['الاسم الكامل', data.profile.fullName],
                ['المسمى الوظيفي', data.profile.roleTitle],
                ['التخصص', data.profile.specialty],
                ['المؤهل العلمي', data.profile.qualification],
                ['جهة العمل', data.profile.organization],
                ['المدرسة', data.profile.school],
                ['الإدارة التعليمية', data.profile.educationDept],
                ['سنوات الخدمة', data.profile.yearsOfService],
              ].map(([k, v]) => (
                <div key={k} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900">
                  <div className="text-xs text-slate-500">{k}</div>
                  <div className="font-semibold mt-1">{v}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                ['الخبرات المهنية', data.profile.experiences],
                ['المهارات الشخصية والمهنية', data.profile.softSkills],
                ['المهارات التقنية', data.profile.techSkills],
                ['الشهادات المهنية', data.profile.certifications],
                ['المشاركات واللجان', data.profile.committees],
                ['المسؤوليات الإدارية والتعليمية', data.profile.responsibilities],
              ].map(([title, list]) => (
                <div key={title as string} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 print-section">
                  <h2 className="font-bold mb-3 flex items-center gap-2"><Briefcase className="w-4 h-4 text-[#C69C2E]" /> {title}</h2>
                  {(list as string[]).length === 0 ? (
                    <p className="text-xs text-slate-500">لم تُضف بنود بعد.</p>
                  ) : (
                    <ul className="list-disc pr-5 space-y-1.5 text-sm">
                      {(list as string[]).map((item, idx) => <li key={idx}>{item}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {route === 'portfolio' && (
          <section className="space-y-8">
            <div className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-wrap justify-between items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold">ملف الإنجاز المهني الإلكتروني</h1>
                <p className="text-sm text-slate-500 mt-1">14 محورًا مهنيًا ومعرض شواهد قابل للبحث والمعاينة والطباعة.</p>
              </div>
              <button onClick={() => window.print()} className="no-print px-4 py-2.5 rounded-xl bg-[#0D1B2A] text-[#E5C158] text-xs font-bold inline-flex items-center gap-2">
                <Printer className="w-4 h-4" /> طباعة ملف الإنجاز كاملًا
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.portfolioSections.map((sec: PortfolioSectionItem) => (
                <div key={sec.key} className="print-section bg-white dark:bg-[#0D1B2A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <h2 className="font-bold text-base text-[#0D1B2A] dark:text-[#E5C158]">{sec.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{sec.summary}</p>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2"><FolderOpen className="w-5 h-5 text-[#C69C2E]" /> معرض الشواهد والأدلة</h2>
                <div className="flex flex-wrap gap-2 no-print">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute right-3 top-3 text-slate-400" />
                    <input value={evidenceSearch} onChange={(e) => setEvidenceSearch(e.target.value)} placeholder="بحث في الشواهد..." className="pr-9 pl-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm" />
                  </div>
                  <select value={evidenceSection} onChange={(e) => setEvidenceSection(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm">
                    <option value="all">كل المحاور</option>
                    {data.portfolioSections.map((s) => <option key={s.key} value={s.key}>{s.title}</option>)}
                  </select>
                </div>
              </div>

              {filteredEvidence.length === 0 ? (
                <p className="text-sm text-slate-500">لا توجد شواهد مرفوعة مطابقة للبحث.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredEvidence.map((ev) => (
                    <div key={ev.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                      <div className="flex justify-between items-start gap-2">
                        <div className="font-bold text-sm">{ev.title}</div>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-amber-100 text-amber-900">{ev.kind.toUpperCase()}</span>
                      </div>
                      <div className="text-xs text-slate-500 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {ev.date}</div>
                      <button onClick={() => setPreviewItem({ title: ev.title, url: ev.url, kind: ev.kind })} className="text-xs font-semibold text-[#9A7416] dark:text-[#E5C158] underline">
                        معاينة المستند / الصورة
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {route === 'practice' && (
          <section className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold">العمل التعليمي والممارسات الصفية</h1>
              <p className="text-sm text-slate-500 mt-1">12 محورًا توثق الممارسات التدريسية والتقويمية.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.practices.map((pr) => (
                <div key={pr.id} className="card-elevated bg-white dark:bg-[#0D1B2A] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="font-bold text-base text-[#0D1B2A] dark:text-[#E5C158] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#C69C2E]" /> {pr.title}
                  </div>
                  <p className="text-sm font-medium">{pr.summary}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{pr.details}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {route === 'plans' && (
          <section className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h1 className="text-2xl font-bold">الخطط والأعمال التعليمية</h1>
              <select value={planType} onChange={(e) => setPlanType(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm">
                <option value="all">كل الأنواع</option>
                {(['الخطة الفصلية','الخطة الأسبوعية','الخطط العلاجية','الخطط الإثرائية','نماذج التحضير','أوراق العمل','الاختبارات والتقييمات','الأنشطة الصفية','الأنشطة اللاصفية','التقارير التعليمية'] as PlanItem['type'][]).map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            {filteredPlans.length === 0 ? (
              <p className="text-sm text-slate-500">لا توجد خطط أو ملفات مضافة بعد.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPlans.map((pl) => (
                  <div key={pl.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-between items-center gap-3">
                    <div>
                      <div className="font-bold text-sm">{pl.title}</div>
                      <div className="text-xs text-slate-500">{pl.type} • {pl.subject} • {pl.year} ({pl.term})</div>
                    </div>
                    {pl.fileUrl && (
                      <a href={pl.fileUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-[#0D1B2A] text-[#E5C158] text-xs font-semibold">فتح</a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {route === 'courses' && (
          <section className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h1 className="text-2xl font-bold">الدورات والتطوير المهني</h1>
              <input value={courseQuery} onChange={(e) => setCourseQuery(e.target.value)} placeholder="ابحث باسم الدورة أو الجهة..." className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm" />
            </div>
            {filteredCourses.length === 0 ? (
              <p className="text-sm text-slate-500">لا توجد دورات مسجلة حاليًا.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCourses.map((c: CourseItem) => (
                  <div key={c.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="font-bold">{c.title}</div>
                    <div className="text-xs text-slate-500">{c.provider} • {c.category} • {c.date} • {c.hours} ساعة</div>
                    {c.certificateUrl && (
                      <button onClick={() => setPreviewItem({ title: c.title, url: c.certificateUrl })} className="text-xs text-[#9A7416] dark:text-[#E5C158] underline">عرض الشهادة</button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {route === 'achievements' && (
          <section className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h1 className="text-2xl font-bold">الإنجازات والمبادرات</h1>
              <select value={achievementCat} onChange={(e) => setAchievementCat(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm">
                <option value="all">كل التصنيفات</option>
                <option value="إنجاز">إنجاز</option>
                <option value="مبادرة">مبادرة</option>
                <option value="مشاركة">مشاركة</option>
              </select>
            </div>
            {filteredAchievements.length === 0 ? (
              <p className="text-sm text-slate-500">لا توجد إنجازات مسجلة بعد.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {filteredAchievements.map((a: AchievementItem) => (
                  <div key={a.id} className="card-elevated p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#C69C2E]/15 text-[#9A7416] dark:text-[#E5C158] font-semibold">{a.category}</span>
                    <div className="font-bold text-base">{a.title}</div>
                    <p className="text-xs text-slate-500 leading-relaxed">{a.summary}</p>
                    <div className="text-[11px] text-slate-400">{a.date} • {a.organizer}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {route === 'news' && (
          <section className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-5">
            <h1 className="text-2xl font-bold">الأخبار والتحديثات</h1>
            {data.news.length === 0 ? (
              <p className="text-sm text-slate-500">لا توجد منشورات حديثة.</p>
            ) : (
              <div className="space-y-4">
                {data.news.map((n: NewsItem) => (
                  <article key={n.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="text-xs text-slate-500">{n.date}</div>
                    <h2 className="font-bold text-lg">{n.title}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{n.summary}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {route === 'contact' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
              <h1 className="text-2xl font-bold">التواصل المهني</h1>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-between gap-2">
                <div className="text-sm flex items-center gap-2"><Mail className="w-4 h-4 text-[#C69C2E]" /> {data.profile.email}</div>
                <button onClick={copyEmail} className="px-3 py-1.5 rounded-lg bg-[#0D1B2A] text-[#E5C158] text-xs inline-flex items-center gap-1">
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} {copied ? 'نُسخ' : 'نسخ'}
                </button>
              </div>
              <div className="text-xs text-slate-500">{data.profile.school} — {data.profile.educationDept}</div>
            </div>
            <form onSubmit={sendContactMessage} className="lg:col-span-7 bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="font-bold text-lg">إرسال رسالة</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input required value={msgForm.senderName} onChange={(e) => setMsgForm({ ...msgForm, senderName: e.target.value })} placeholder="الاسم الكامل" className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm" />
                <input required type="email" value={msgForm.senderEmail} onChange={(e) => setMsgForm({ ...msgForm, senderEmail: e.target.value })} placeholder="البريد الإلكتروني" className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm" />
              </div>
              <input value={msgForm.subject} onChange={(e) => setMsgForm({ ...msgForm, subject: e.target.value })} placeholder="الموضوع" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm" />
              <textarea required rows={4} value={msgForm.body} onChange={(e) => setMsgForm({ ...msgForm, body: e.target.value })} placeholder="نص الرسالة..." className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm" />
              <button type="submit" className="px-6 py-3 rounded-xl bg-[#0D1B2A] text-[#E5C158] font-bold text-sm">إرسال الرسالة</button>
            </form>
          </section>
        )}

        {route === 'admin' && (
          <section className="bg-white dark:bg-[#0D1B2A] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
            {!isAdminAuth ? (
              <form onSubmit={handleLogin} className="max-w-md mx-auto space-y-4 py-8">
                <div className="w-12 h-12 rounded-2xl bg-[#0D1B2A] text-[#E5C158] flex items-center justify-center mx-auto"><Lock className="w-6 h-6" /></div>
                <h1 className="text-xl font-bold text-center">دخول لوحة التحكم الخاصة</h1>
                <p className="text-xs text-slate-500 text-center">المصادقة تتم على خادم Cloudflare Worker ولا تُخزّن أي كلمة مرور في المتصفح.</p>
                <input type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="كلمة مرور الإدارة" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm" />
                <button type="submit" className="w-full py-3 rounded-xl bg-[#0D1B2A] text-[#E5C158] font-bold text-sm">تسجيل الدخول</button>
              </form>
            ) : (
              <>
                <div className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div className="flex flex-wrap gap-2 text-xs">
                    {[
                      ['profile', 'البيانات والسيرة'],
                      ['portfolio', 'محاور الإنجاز'],
                      ['items', 'الرفع والإضافات'],
                      ['messages', `الرسائل (${messages.length})`],
                      ['settings', 'الإعدادات والنسخ'],
                    ].map(([k, label]) => (
                      <button key={k} onClick={() => setAdminTab(k as typeof adminTab)} className={`px-3.5 py-2 rounded-xl font-semibold ${adminTab === k ? 'bg-[#C69C2E] text-[#0D1B2A]' : 'bg-slate-100 dark:bg-slate-800'}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <button onClick={handleLogout} className="px-3 py-2 rounded-xl border border-red-300 text-red-600 text-xs inline-flex items-center gap-1">
                    <LogOut className="w-3.5 h-3.5" /> خروج
                  </button>
                </div>

                {adminTab === 'profile' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {[
                      ['الاسم الكامل', 'fullName'],
                      ['المسمى الوظيفي', 'roleTitle'],
                      ['التخصص', 'specialty'],
                      ['المؤهل العلمي', 'qualification'],
                      ['المدرسة', 'school'],
                      ['الإدارة التعليمية', 'educationDept'],
                      ['سنوات الخدمة', 'yearsOfService'],
                      ['البريد الإلكتروني', 'email'],
                    ].map(([label, key]) => (
                      <label key={key} className="space-y-1">
                        <span className="text-xs text-slate-500">{label}</span>
                        <input
                          value={String(data.profile[key as keyof SiteData['profile']] || '')}
                          onChange={(e) => setData({ ...data, profile: { ...data.profile, [key]: e.target.value } })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                        />
                      </label>
                    ))}
                    <label className="md:col-span-2 space-y-1">
                      <span className="text-xs text-slate-500">النبذة التعريفية</span>
                      <textarea rows={3} value={data.profile.bio} onChange={(e) => setData({ ...data, profile: { ...data.profile, bio: e.target.value } })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                    </label>
                    <div className="md:col-span-2">
                      <button onClick={() => saveSiteData(data)} className="px-6 py-2.5 rounded-xl bg-[#0D1B2A] text-[#E5C158] font-bold">حفظ التعديلات</button>
                    </div>
                  </div>
                )}

                {adminTab === 'portfolio' && (
                  <div className="space-y-3">
                    {data.portfolioSections.map((sec, idx) => (
                      <div key={sec.key} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                        <div className="font-bold text-sm">{sec.title}</div>
                        <textarea
                          rows={2}
                          value={sec.summary}
                          onChange={(e) => {
                            const copyArr = [...data.portfolioSections];
                            copyArr[idx] = { ...sec, summary: e.target.value };
                            setData({ ...data, portfolioSections: copyArr });
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm"
                        />
                      </div>
                    ))}
                    <button onClick={() => saveSiteData(data)} className="px-6 py-2.5 rounded-xl bg-[#0D1B2A] text-[#E5C158] font-bold text-sm">حفظ محاور الإنجاز</button>
                  </div>
                )}

                {adminTab === 'items' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="font-bold flex items-center gap-2"><Upload className="w-4 h-4 text-[#C69C2E]" /> رفع شاهد / PDF / صورة</div>
                      <input value={uploadTitle} onChange={(e) => setUploadTitle(e.target.value)} placeholder="عنوان الشاهد" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent" />
                      <select value={uploadSection} onChange={(e) => setUploadSection(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                        {data.portfolioSections.map((s) => <option key={s.key} value={s.key}>{s.title}</option>)}
                      </select>
                      <input type="file" accept=".pdf,image/*" onChange={(e) => handleUpload(e.target.files?.[0] || null, 'evidence')} className="text-xs" />
                    </div>
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="font-bold">الصورة الشخصية</div>
                      <input type="file" accept="image/*" onChange={(e) => handleUpload(e.target.files?.[0] || null, 'avatar')} className="text-xs" />
                    </div>
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="font-bold">ملف السيرة الذاتية (PDF)</div>
                      <input type="file" accept=".pdf" onChange={(e) => handleUpload(e.target.files?.[0] || null, 'cv')} className="text-xs" />
                    </div>
                  </div>
                )}

                {adminTab === 'messages' && (
                  <div className="space-y-3">
                    {messages.length === 0 ? (
                      <p className="text-sm text-slate-500">لا توجد رسائل واردة.</p>
                    ) : (
                      messages.map((m) => (
                        <div key={m.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-between items-start gap-3">
                          <div>
                            <div className="font-bold text-sm">{m.subject} — <span className="text-slate-500 font-normal">{m.senderName} ({m.senderEmail})</span></div>
                            <p className="text-sm mt-1">{m.body}</p>
                          </div>
                          <button
                            onClick={async () => {
                              await fetch(`/api/admin/messages/${m.id}`, { method: 'DELETE' });
                              loadMessages();
                            }}
                            className="text-xs text-red-600 underline"
                          >
                            حذف
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {adminTab === 'settings' && (
                  <div className="space-y-5 text-sm">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        ['سنوات الخبرة', 'experienceYears'],
                        ['الدورات', 'coursesCount'],
                        ['الإنجازات', 'achievementsCount'],
                        ['المبادرات', 'initiativesCount'],
                      ].map(([label, key]) => (
                        <label key={key} className="space-y-1">
                          <span className="text-xs text-slate-500">{label}</span>
                          <input
                            value={data.settings.stats[key as keyof SiteData['settings']['stats']]}
                            onChange={(e) =>
                              setData({
                                ...data,
                                settings: { ...data.settings, stats: { ...data.settings.stats, [key]: e.target.value } },
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
                          />
                        </label>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button onClick={() => saveSiteData(data)} className="px-5 py-2.5 rounded-xl bg-[#0D1B2A] text-[#E5C158] font-bold">حفظ الإحصائيات</button>
                      <button
                        onClick={() => {
                          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                          const a = document.createElement('a');
                          a.href = URL.createObjectURL(blob);
                          a.download = 'teacher-portfolio-backup.json';
                          a.click();
                        }}
                        className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold"
                      >
                        تصدير نسخة احتياطية JSON
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {route === '404' && (
          <section className="text-center py-20 space-y-4">
            <BookOpen className="w-12 h-12 mx-auto text-[#C69C2E]" />
            <h1 className="text-2xl font-bold">الصفحة غير موجودة</h1>
            <button onClick={() => setRoute('home')} className="px-5 py-2.5 rounded-xl bg-[#0D1B2A] text-[#E5C158] font-bold text-sm">العودة للرئيسية</button>
          </section>
        )}
      </main>

      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B2A] py-6 px-4 text-center text-xs text-slate-500">
        {data.profile.fullName} • {data.profile.organization} • جميع الحقوق محفوظة © {new Date().getFullYear()}
      </footer>

      {previewItem && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0D1B2A] rounded-2xl max-w-3xl w-full p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">{previewItem.title}</h3>
              <button onClick={() => setPreviewItem(null)}><X className="w-5 h-5" /></button>
            </div>
            {previewItem.kind === 'pdf' || previewItem.url.endsWith('.pdf') ? (
              <iframe src={previewItem.url} className="w-full h-[65vh] rounded-xl border" title={previewItem.title} />
            ) : (
              <img src={previewItem.url} alt={previewItem.title} className="max-h-[65vh] mx-auto rounded-xl object-contain" />
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 left-5 z-50 bg-[#0D1B2A] text-[#E5C158] border border-[#C69C2E]/40 px-4 py-2.5 rounded-xl text-sm shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}