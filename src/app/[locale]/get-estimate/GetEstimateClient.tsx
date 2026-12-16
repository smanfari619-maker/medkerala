'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { SITE_CONFIG } from '@/lib/config';
import { submitEnquiry } from '@/app/actions/enquiry';
import {
  User, Stethoscope, DollarSign, CheckCircle, MessageCircle, ChevronRight, ChevronLeft,
  AlertCircle, Mail, ShieldCheck, HeartPulse, Activity, Sparkles, Baby, Sprout, Brain,
  Shield, PlusCircle, Eye, ChevronDown, Search, Globe, Clock, Zap, CheckCircle2, FileText, Lock
} from 'lucide-react';

// ============================================================
// DATA LAYER
// ============================================================

type AccommodationType = 'apartment' | 'budget' | 'premium' | 'none';

interface AddonService {
  id: string;
  labelEn: string;
  labelAr: string;
  priceNoteEn: string;
  priceNoteAr: string;
  costPerDay: number;
  costFixed: number;
  isIncluded: boolean;
}

const TREATMENT_COSTS: Record<string, { min: number; max: number; suggestedDays: number }> = {
  Cardiac:          { min: 6000,  max: 10000, suggestedDays: 21 },
  Orthopaedics:     { min: 4500,  max: 8000,  suggestedDays: 18 },
  Dental:           { min: 500,   max: 4500,  suggestedDays: 7  },
  Ayurveda:         { min: 1500,  max: 3500,  suggestedDays: 21 },
  Fertility:        { min: 2500,  max: 5500,  suggestedDays: 20 },
  Neurology:        { min: 6500,  max: 18000, suggestedDays: 14 },
  Oncology:         { min: 8000,  max: 35000, suggestedDays: 30 },
  Gastroenterology: { min: 25000, max: 55000, suggestedDays: 21 },
  Ophthalmology:    { min: 800,   max: 3500,  suggestedDays: 7  },
  Other:            { min: 1000,  max: 8000,  suggestedDays: 14 },
};

const SPECIALITIES = [
  { id: 'Cardiac',          labelEn: 'Cardiac / Heart',          labelAr: 'القلب والشرايين',     icon: HeartPulse },
  { id: 'Orthopaedics',     labelEn: 'Joint Replacement',        labelAr: 'العظام والمفاصل',     icon: Activity },
  { id: 'Dental',           labelEn: 'Dental Care',              labelAr: 'طب الأسنان',          icon: Sparkles },
  { id: 'Fertility',        labelEn: 'IVF / Fertility',          labelAr: 'أطفال الأنابيب',      icon: Baby },
  { id: 'Ayurveda',         labelEn: 'Ayurveda / Wellness',      labelAr: 'الأيورفيدا',          icon: Sprout },
  { id: 'Neurology',        labelEn: 'Neurology',                labelAr: 'الأعصاب',             icon: Brain },
  { id: 'Oncology',         labelEn: 'Oncology / Cancer',        labelAr: 'الأورام والسرطان',    icon: Shield },
  { id: 'Gastroenterology', labelEn: 'Gastroenterology & Liver', labelAr: 'الجهاز الهضمي والكبد', icon: Stethoscope },
  { id: 'Ophthalmology',    labelEn: 'Ophthalmology / Eye',      labelAr: 'العيون والليزك',       icon: Eye },
  { id: 'Other',            labelEn: 'Other Speciality',         labelAr: 'تخصص آخر',            icon: PlusCircle },
];

const ADDON_SERVICES: AddonService[] = [
  { id: 'pickup',     labelEn: 'Airport Pickup & Dropoff',         labelAr: 'الاستقبال والإرجاع من المطار',     priceNoteEn: 'INCLUDED FREE', priceNoteAr: 'مشمول مجاناً',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'translator', labelEn: 'Arabic Medical Translator',         labelAr: 'مترجم طبي للغة العربية',          priceNoteEn: 'INCLUDED FREE', priceNoteAr: 'مشمول مجاناً',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'visa',       labelEn: 'Hospital Visa Invitation Letter',   labelAr: 'خطاب دعوة التأشيرة',             priceNoteEn: 'INCLUDED FREE', priceNoteAr: 'مشمول مجاناً',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'sim',        labelEn: 'Local Indian SIM Card on Arrival',  labelAr: 'شريحة اتصال هندية عند الوصول',   priceNoteEn: 'INCLUDED FREE', priceNoteAr: 'مشمول مجاناً',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'meals',      labelEn: 'Daily Meal Arrangement',            labelAr: 'ترتيب الوجبات اليومية',           priceNoteEn: 'from ~$20/day', priceNoteAr: 'من ~٢٠ دولار/يوم', costPerDay: 20, costFixed: 0,   isIncluded: false },
  { id: 'tour',       labelEn: 'Kerala Sightseeing Tour (1 Day)',   labelAr: 'جولة سياحية في كيرلا (يوم كامل)', priceNoteEn: 'from ~$250 base', priceNoteAr: 'من ~٢٠ دولار/يوم', costPerDay: 0,  costFixed: 250, isIncluded: false },
  { id: 'companion',  labelEn: 'Companion Support Program',         labelAr: 'برنامج رعاية المرافق',            priceNoteEn: '~$50/day',      priceNoteAr: '~٥٠ دولار/يوم', costPerDay: 50, costFixed: 0,   isIncluded: false },
];

// ============================================================
// FORM STATE
// ============================================================

interface FormData {
  fullName: string;
  country: string;
  phone: string;
  email: string;
  speciality: string;
  conditionDetail: string;
  urgency: string;
  totalDays: number;
  companions: number;
  accommodationType: AccommodationType;
  selectedServices: string[];
  additionalNotes: string;
}

const TOTAL_STEPS = 2;

// ============================================================
// MAIN PAGE
// ============================================================

export default function GetEstimatePage() {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [data, setData] = useState<FormData>({
    fullName: '',
    country: '',
    phone: '',
    email: '',
    speciality: '',
    conditionDetail: '',
    urgency: '',
    totalDays: 14,
    companions: 0,
    accommodationType: 'apartment',
    selectedServices: ['pickup', 'translator', 'visa', 'sim'],
    additionalNotes: '',
  });

  const updateData = (updates: Partial<FormData>) => {
    setData(prev => {
      const updated = { ...prev, ...updates };
      if (updates.speciality && updates.speciality !== prev.speciality) {
        const suggest = TREATMENT_COSTS[updates.speciality]?.suggestedDays;
        if (suggest) {
          updated.totalDays = suggest;
        }
      }
      return updated;
    });
    const cleared = { ...errors };
    Object.keys(updates).forEach(k => delete cleared[k]);
    setErrors(cleared);
  };

  // Cost Calculation
  const costEstimate = useMemo(() => {
    const tr = TREATMENT_COSTS[data.speciality] ?? TREATMENT_COSTS['Other'];
    
    const accommodationRates: Record<AccommodationType, number> = {
      apartment: 80,
      budget: 60,
      premium: 180,
      none: 0
    };
    
    const rate = accommodationRates[data.accommodationType];
    const accomm = rate * data.totalDays;
    
    const addons = data.selectedServices.reduce((acc, id) => {
      const svc = ADDON_SERVICES.find(s => s.id === id);
      if (!svc || svc.isIncluded) return acc;
      return acc + (svc.costPerDay > 0 ? svc.costPerDay * data.totalDays : svc.costFixed);
    }, 0);

    return {
      treatmentMin: tr.min,
      treatmentMax: tr.max,
      accommodation: accomm,
      addons,
      totalMin: tr.min + accomm + addons,
      totalMax: tr.max + accomm + addons,
    };
  }, [data.speciality, data.totalDays, data.selectedServices, data.accommodationType]);

  // Step Validation
  const validateStep = (s: number): boolean => {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!data.speciality) {
        e.speciality = isRtl ? 'يرجى اختيار التخصص' : 'Please select a speciality';
      }
      if (data.conditionDetail.trim().length < 10) {
        e.conditionDetail = isRtl ? 'يرجى كتابة وصف موجز لحالتك (١٠ أحرف على الأقل)' : 'Please briefly describe your condition (min 10 chars)';
      }
      if (!data.urgency) {
        e.urgency = isRtl ? 'يرجى تحديد موعد السفر' : 'Please select travel urgency';
      }
    }
    if (s === 2) {
      if (data.fullName.trim().length < 2) {
        e.fullName = isRtl ? 'الاسم الكامل مطلوب' : 'Full name is required';
      }
      if (!data.country.trim()) {
        e.country = isRtl ? 'الدولة مطلوبة' : 'Country is required';
      }
      if (!data.email.trim() || !data.email.includes('@')) {
        e.email = isRtl ? 'البريد الإلكتروني مطلوب' : 'Valid email address is required';
      }
      if (!data.phone.trim()) {
        e.phone = isRtl ? 'رقم الهاتف/الواتساب مطلوب' : 'Phone/WhatsApp number is required';
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) {
      setStep(p => Math.min(p + 1, TOTAL_STEPS));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  const goPrev = () => {
    setStep(p => Math.max(p - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleService = (id: string) => {
    const svc = ADDON_SERVICES.find(s => s.id === id);
    if (svc?.isIncluded) return;
    updateData({
      selectedServices: data.selectedServices.includes(id)
        ? data.selectedServices.filter(s => s !== id)
        : [...data.selectedServices, id],
    });
  };

  const handleSubmit = () => {
    if (!validateStep(2)) return;

    const accommLabel = {
      apartment: isRtl ? 'شقة مفروشة مخصصة للمرضى (~٨٠$/ليلة)' : 'Patient Serviced Suite (~$80/night)',
      budget: isRtl ? 'فندق اقتصادي ٣ نجوم (~٦٠$/ليلة)' : '3-Star Budget Hotel (~$60/night)',
      premium: isRtl ? 'فندق فاخر ٤-٥ نجوم (~١٨٠$/ليلة)' : '4/5-Star Premium Hotel (~$180/night)',
      none: isRtl ? 'سأقوم بحجز السكن بنفسي' : 'I will book my own stay'
    }[data.accommodationType];

    const svcList = data.selectedServices
      .map(id => ADDON_SERVICES.find(s => s.id === id))
      .filter(Boolean)
      .map(s => (isRtl ? s!.labelAr : s!.labelEn))
      .join('\n  • ');

    submitEnquiry({
      name: data.fullName,
      email: data.email,
      phone: data.phone,
      message: `Calculated Treatment Quote Request:\n- Speciality: ${data.speciality}\n- Condition: ${data.conditionDetail}\n- Travel Urgency: ${data.urgency}\n- Accommodation: ${accommLabel}\n- Companions: ${data.companions}\n- Expected stay: ${data.totalDays} days\n- Preliminary cost estimate: $${costEstimate.totalMin} - $${costEstimate.totalMax}\n- Logistics services: ${svcList || 'None'}\n- Notes: ${data.additionalNotes || 'None'}`
    }).catch(err => console.error('Failed to submit estimate details to backend:', err));

    setSubmitted(true);
  };

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  const STEPS = [
    { num: 1, titleEn: 'Your Needs', titleAr: 'متطلباتك', icon: Stethoscope },
    { num: 2, titleEn: 'Contact & Quote', titleAr: 'الاتصال والتقدير', icon: User },
  ];

  // ── Success / Live Care Portal Screen ──
  if (submitted) {
    const isUrgentCase = data.urgency === 'urgent' || data.urgency === 'immediate' || data.urgency.toLowerCase().includes('urgent');
    const waPreFilledText = isRtl
      ? `مرحباً علاج في كيرلا، أنا ${data.fullName || 'مريض'} من ${data.country || 'الخليج'}. لقد أرسلت للتو طلباً لتقدير تكلفة علاج (${data.speciality || 'استشارة'}). أود تأكيد استلام الحالة ومتابعة الخطة الطبية.`
      : `Hello TreatInKerala, I am ${data.fullName || 'a patient'} from ${data.country || 'abroad'}. I just submitted an estimate request for ${data.speciality || 'medical treatment'}. Please confirm my case was received and let me know the next steps.`;

    const milestoneSteps = [
      {
        num: '01',
        titleEn: 'Case Submitted & Logged',
        titleAr: 'تم استلام الحالة وتسجيلها',
        descEn: 'Your medical details have been securely captured by our triage team.',
        descAr: 'تم حفظ تفاصيل حالتك الطبية بأمان لدى فريق الفرز الطبي لدينا.',
        status: 'done',
      },
      {
        num: '02',
        titleEn: 'Physician & Specialist Review (Active)',
        titleAr: 'مراجعة الطبيب المنسق والاستشاري (جارٍ الآن)',
        descEn: 'Our medical doctor coordinator in Calicut reviews your reports within 24 hours.',
        descAr: 'يقوم طبيبنا المنسق في كالكوت بمراجعة تقاريرك خلال ٢٤ ساعة كحد أقصى.',
        status: 'active',
      },
      {
        num: '03',
        titleEn: 'JCI / NABH Hospital Matching',
        titleAr: 'مطابقة المستشفيات المعتمدة وكبار الجراحين',
        descEn: 'We consult accredited hospital departments for surgeon availability and suitability.',
        descAr: 'نستشير كبار الجراحين ورؤساء الأقسام للتحقق من المواعيد وأفضل خطة.',
        status: 'pending',
      },
      {
        num: '04',
        titleEn: 'Official Itemized Treatment Quote',
        titleAr: 'عرض السعر التفصيلي وخطة الإقامة',
        descEn: 'You receive transparent hospital quotes directly on official letterheads.',
        descAr: 'نرسل لك عروض الأسعار الرسمية الصادرة من المستشفى مع تفاصيل الإقامة.',
        status: 'pending',
      },
      {
        num: '05',
        titleEn: 'Medical Visa & Airport Arrival',
        titleAr: 'خطاب التأشيرة الطبية والاستقبال في كيرلا',
        descEn: 'We issue your visa invitation letter, arrange airport pickup, and assign your Arabic coordinator.',
        descAr: 'نصدر خطاب التأشيرة، نرتب الاستقبال من المطار ونخصص لك منسقاً ومترجماً مرافقاً.',
        status: 'pending',
      },
    ];

    return (
      <div
        className="page-top pb-16 lg:pb-24 min-h-screen bg-[#FAF7F2]"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <div className="container-site">
          <div className="max-w-3xl space-y-8">
          
            {/* Main Confirmation Hero Card */}
            <div className="space-y-6 rounded-2xl border border-[#1B4332]/8 bg-white p-6 sm:p-10">
              <div className="max-w-2xl space-y-3">
                <span className="eyebrow block">{isRtl ? 'تم فتح ملفك الطبي بنجاح' : 'Medical file opened'}</span>

                <h1 className="type-hero">
                  {isRtl
                    ? `أهلاً بك ${data.fullName || 'عزيزنا المريض'}، بدأت رحلتك العلاجية`
                    : `Welcome ${data.fullName || 'Friend'}, Your Healthcare Journey Has Started`}
                </h1>

                <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans font-light">
                  {isRtl
                    ? 'تم استلام تفاصيل حالتك الطبية بأمان. فريق التنسيق الطبي لدينا في كيرلا يعمل الآن على إعداد أفضل الخيارات العلاجية وعروض الأسعار المباشرة.'
                    : 'Your clinical details have been securely logged. Our dedicated medical liaison team in Kerala is now reviewing your requirements to prepare verified hospital options.'}
                </p>
              </div>

              {/* Urgent Priority Notice if selected */}
              {isUrgentCase && (
                <div className="bg-amber-50 border border-amber-300/60 rounded-2xl p-4 text-start flex items-start gap-3 max-w-2xl mx-auto shadow-xs">
                  <Zap className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-0.5">
                    <p className="font-bold text-amber-900 font-sans">
                      {isRtl ? 'حالة ذات أولوية عاجلة' : 'Priority Urgent Case'}
                    </p>
                    <p className="text-amber-800/90 leading-relaxed font-light">
                      {isRtl
                        ? 'لقد حددت موعد السفر كأمر عاجل. سيقوم استشارينا الطبي بالتواصل معك على واتساب خلال أقل من ساعتين.'
                        : 'You indicated urgent travel requirements. Our senior coordinator is expediting your review to respond within 2 hours.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Instant WhatsApp Action for Peace of Mind */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(waPreFilledText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary min-h-12 px-6 py-3 text-sm"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{isRtl ? 'تأكيد الحالة عبر واتساب فوراً' : 'Confirm via WhatsApp Now'}</span>
                </a>
              </div>

              <p className="text-[11px] text-text-muted/70 font-sans">
                {isRtl
                  ? `رقم التنسيق المباشر: ${SITE_CONFIG.phone} • متاح باللغة العربية والإنجليزية ٢٤/٧`
                  : `Direct Coordinator Desk: ${SITE_CONFIG.phone} • Available in Arabic & English 24/7`}
              </p>
            </div>

            {/* Real-Time Journey Milestones Tracker */}
            <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#1B4332]/8  space-y-6 text-start">
              <div className="flex items-center justify-between gap-4 border-b border-dotted border-[#1B4332]/25 pb-4">
                <div>
                  <span className="eyebrow eyebrow-light">
                    {isRtl ? 'متابعة مسار العلاج' : 'Live Care Tracker'}
                  </span>
                  <h3 className="type-h4">
                    {isRtl ? 'ماذا يحدث الآن في رحلتك؟' : 'What Happens Next in Your Journey?'}
                  </h3>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 bg-[#FAF7F2] border border-[#1B4332]/8 px-3 py-1.5 rounded-full text-xs font-semibold text-[#1B4332]">
                  <Clock className="h-3.5 w-3.5 text-[#D4A96A]" />
                  <span>{isRtl ? 'زمن الاستجابة: ٢٤ ساعة' : 'Max 24h turnaround'}</span>
                </div>
              </div>

              <div className="space-y-4">
                {milestoneSteps.map((m) => {
                  const isDone = m.status === 'done';
                  const isActive = m.status === 'active';
                  return (
                    <div
                      key={m.num}
                      className={`flex items-start gap-4 p-4 rounded-2xl border transition-all ${
                        isActive
                          ? 'bg-[#F5F8F4] border-[#2D6A4F]/30 shadow-xs ring-1 ring-[#2D6A4F]/10'
                          : isDone
                          ? 'bg-white border-[#1B4332]/8'
                          : 'bg-white border-[#1B4332]/8 opacity-60'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold font-sans ${
                          isDone
                            ? 'bg-[#1B4332] text-white'
                            : isActive
                            ? 'bg-[#1B4332] text-white'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {isDone ? '✓' : m.num}
                      </div>

                      <div className="space-y-0.5 text-start flex-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <h4 className={`text-sm font-bold font-sans ${isActive ? 'text-[#1B4332]' : 'text-slate-800'}`}>
                            {isRtl ? m.titleAr : m.titleEn}
                          </h4>
                          {isActive && (
                            <span className="text-[10px] font-bold bg-[#2D6A4F]/10 text-[#2D6A4F] px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {isRtl ? 'قيد التنفيذ الآن' : 'In Progress'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-text-muted font-light leading-relaxed">
                          {isRtl ? m.descAr : m.descEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* What to Prepare in Advance Checklist */}
            <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#1B4332]/8  space-y-6 text-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF7F2] text-[#2D6A4F] border border-[#2D6A4F]/10 flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="type-h4">
                    {isRtl ? 'المستندات التي يفضل تجهيزها أثناء الانتظار' : 'Documents to Prepare While You Wait'}
                  </h3>
                  <p className="text-xs text-text-muted">
                    {isRtl ? 'إرسال هذه التقارير يساعد كبار الجراحين على إعطاء تشخيص فوري دقيق' : 'Having these ready helps our surgeons give you an immediate, accurate assessment'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  {
                    en: 'Recent MRI / CT Scans / X-Rays (within last 6 months)',
                    ar: 'صور الرنين المغناطيسي أو الأشعة المقطعية الحديثة',
                  },
                  {
                    en: 'Latest Blood Work & Discharge Summary (if any)',
                    ar: 'تحاليل الدم الأخيرة أو تقرير الخروج من المستشفى السابق',
                  },
                  {
                    en: 'Passport Copy of Patient & Traveling Companion',
                    ar: 'نسخة جواز سفر المريض والمرافق (لإصدار خطاب التأشيرة الطبية)',
                  },
                  {
                    en: 'List of Current Daily Medications & Dosages',
                    ar: 'قائمة الأدوية اليومية والجرعات الحالية',
                  },
                ].map((doc, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FAF7F2] border border-[#1B4332]/8 rounded-xl p-4.5 flex items-start gap-2.5 text-[#1B4332] font-light"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                    <span>{isRtl ? doc.ar : doc.en}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-dotted border-[#1B4332]/25 flex-wrap gap-4 text-xs text-text-muted">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#2D6A4F]" />
                  <span>{isRtl ? 'بياناتك الطبية مشفرة ومحمية بسرية تامة' : 'Your medical data is 100% confidential and secure'}</span>
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                  className="text-[#2D6A4F] hover:text-[#1B4332] font-bold underline cursor-pointer font-sans"
                >
                  {isRtl ? 'تقديم طلب لحالة أخرى' : 'Submit another estimate request'}
                </button>
              </div>
            </div>

          </div>
          </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen page-top bg-[#FAF7F2] pb-16 lg:pb-24">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">

          {/* Page Header */}
          <div className="mb-8 max-w-2xl space-y-3">
            <span className="eyebrow">
              {isRtl ? 'تقدير تكلفة مباشر' : 'Direct cost estimate'}
            </span>
            <h1 className="type-hero">
              {isRtl ? 'احصل على تقدير لرحلتك العلاجية.' : 'Get a quote for your treatment.'}
            </h1>
            <p className="copy max-w-xl">
              {isRtl
                ? 'أخبرنا بنوع العلاج وسنحسب لك تقديراً أولياً شاملاً، دون أي التزام.'
                : 'Tell us the treatment you need and get a preliminary cost breakdown, with no commitment.'}
            </p>
          </div>

          {/* Steps */}
          <ol className="mb-8 flex items-center gap-6 border-b border-dotted border-[#1B4332]/25 pb-3 text-sm">
            {STEPS.map((s) => (
              <li
                key={s.num}
                className={`flex items-center gap-2 ${
                  s.num === step ? 'font-semibold text-[#1B4332]' : 'text-[#5D6B64]'
                }`}
              >
                <span className="font-display tabular-nums">
                  {String(s.num).padStart(2, '0')}
                </span>
                <span>{isRtl ? s.titleAr : s.titleEn}</span>
              </li>
            ))}
          </ol>

          {/* Main Form Card */}
          <div dir={isRtl ? 'rtl' : 'ltr'}>

            {/* ── STEP 1 ── */}
            {step === 1 && (
              <div className="space-y-8">

                {/* Step header */}
                <div className="space-y-2 border-b border-dotted border-[#1B4332]/25 pb-5">
                  <h2 className="type-h3">
                    {isRtl ? 'حالتك الطبية وتفضيلاتك.' : 'Medical needs.'}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5D6B64]">
                    {isRtl
                      ? 'حدد التخصص وتفاصيل الإقامة لبدء حساب التكلفة.'
                      : 'Select your speciality and stay details to begin the estimate.'}
                  </p>
                </div>

                {/* Speciality */}
                <div className="space-y-3">
                  <SectionLabel required>{isRtl ? 'التخصص الطبي' : 'Medical speciality'}</SectionLabel>
                  <div className="grid grid-cols-2 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-3 lg:grid-cols-5">
                    {SPECIALITIES.map(sp => {
                      const active = data.speciality === sp.id;
                      return (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => updateData({ speciality: sp.id })}
                          aria-pressed={active}
                          className={`border-e border-b border-dotted border-[#1B4332]/25 p-4 text-start text-sm leading-snug transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1B4332] font-semibold text-white'
                              : 'text-[#3D4A43] hover:bg-white'
                          }`}
                        >
                          {isRtl ? sp.labelAr : sp.labelEn}
                        </button>
                      );
                    })}
                  </div>
                  {errors.speciality && <ErrorMessage>{errors.speciality}</ErrorMessage>}
                </div>

                {/* Condition details */}
                <div className="space-y-2">
                  <SectionLabel required>
                    {isRtl ? 'وصف موجز للحالة' : 'Brief description of your condition'}
                  </SectionLabel>
                  <textarea
                    rows={3}
                    className={`w-full resize-none border-0 border-b border-dotted bg-transparent py-3 text-base leading-relaxed text-[#1B4332] placeholder-[#5D6B64] focus:border-[#1B4332] focus:outline-none focus:ring-0 ${
                      errors.conditionDetail ? 'border-red-300' : 'border-[#1B4332]/25'
                    }`}
                    placeholder={isRtl ? 'مثال: أحتاج استبدال مفصل الركبة منذ سنتين…' : 'e.g. Need a knee replacement after two years of joint pain…'}
                    value={data.conditionDetail}
                    onChange={e => updateData({ conditionDetail: e.target.value })}
                  />
                  {errors.conditionDetail && <ErrorMessage>{errors.conditionDetail}</ErrorMessage>}
                </div>

                {/* Stay & companions */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <SectionLabel>{isRtl ? 'أيام الإقامة المتوقعة' : 'Expected stay'}</SectionLabel>
                    <select
                      value={data.totalDays}
                      onChange={e => updateData({ totalDays: Number(e.target.value) })}
                      className="mt-2 w-full cursor-pointer appearance-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent py-3 text-base text-[#1B4332] focus:border-[#1B4332] focus:outline-none focus:ring-0"
                    >
                      {Array.from({ length: 88 }, (_, i) => i + 3).map(d => (
                        <option key={d} value={d}>
                          {d} {isRtl ? 'يوم' : 'days'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <SectionLabel>{isRtl ? 'عدد المرافقين' : 'Companions'}</SectionLabel>
                    <select
                      value={data.companions}
                      onChange={e => updateData({ companions: Number(e.target.value) })}
                      className="mt-2 w-full cursor-pointer appearance-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent py-3 text-base text-[#1B4332] focus:border-[#1B4332] focus:outline-none focus:ring-0"
                    >
                      {Array.from({ length: 11 }, (_, i) => i).map(n => (
                        <option key={n} value={n}>
                          {n} {isRtl ? (n === 1 ? 'مرافق' : 'مرافقين') : n === 1 ? 'companion' : 'companions'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Accommodation */}
                <div className="space-y-3">
                  <SectionLabel required>{isRtl ? 'فئة السكن' : 'Accommodation'}</SectionLabel>
                  <div className="grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-2">
                    {[
                      { id: 'apartment' as const, titleEn: 'Patient serviced suite', titleAr: 'شقة مفروشة للمرضى', priceEn: '~$80/night', priceAr: '~٨٠$/ليلة', descEn: 'Furnished, with kitchen access', descAr: 'مجهزة بالكامل مع مطبخ' },
                      { id: 'budget' as const, titleEn: '3-star hotel', titleAr: 'فندق ٣ نجوم', priceEn: '~$60/night', priceAr: '~٦٠$/ليلة', descEn: 'Standard rooms near the hospital', descAr: 'غرف قياسية قرب المستشفى' },
                      { id: 'premium' as const, titleEn: '4/5-star hotel', titleAr: 'فندق ٤-٥ نجوم', priceEn: '~$180/night', priceAr: '~١٨٠$/ليلة', descEn: 'Luxury hotel with room service', descAr: 'فندق فاخر مع خدمة الغرف' },
                      { id: 'none' as const, titleEn: 'I will book my own', titleAr: 'سأحجز بنفسي', priceEn: 'Self-arranged', priceAr: 'ترتيب ذاتي', descEn: 'We coordinate transport to your address', descAr: 'ننسق النقل إلى عنوانك' },
                    ].map((tier) => {
                      const active = data.accommodationType === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => updateData({ accommodationType: tier.id })}
                          aria-pressed={active}
                          className={`flex flex-col gap-1 border-e border-b border-dotted border-[#1B4332]/25 p-4 text-start transition-colors cursor-pointer ${
                            active ? 'bg-[#1B4332] text-white' : 'hover:bg-white'
                          }`}
                        >
                          <span className="flex items-baseline justify-between gap-3 text-sm font-semibold">
                            <span>{isRtl ? tier.titleAr : tier.titleEn}</span>
                            <span className={`font-display text-xs tabular-nums ${active ? 'text-[#D4A96A]' : 'text-[#8C6D37]'}`}>
                              {isRtl ? tier.priceAr : tier.priceEn}
                            </span>
                          </span>
                          <span className={`text-xs leading-relaxed ${active ? 'text-white/70' : 'text-[#5D6B64]'}`}>
                            {isRtl ? tier.descAr : tier.descEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Logistics add-ons */}
                <div className="space-y-3 border-t border-dotted border-[#1B4332]/25 pt-5">
                  <SectionLabel>{isRtl ? 'خدمات إضافية' : 'Additional support'}</SectionLabel>
                  <div className="grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-2">
                    {ADDON_SERVICES.map(svc => {
                      const checked = data.selectedServices.includes(svc.id);
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => toggleService(svc.id)}
                          disabled={svc.isIncluded}
                          aria-pressed={checked}
                          className={`flex flex-col gap-1 border-e border-b border-dotted border-[#1B4332]/25 p-4 text-start transition-colors last:sm:col-span-2 ${
                            svc.isIncluded ? 'cursor-default' : 'cursor-pointer'
                          } ${checked ? 'bg-[#E7EDE5]' : 'hover:bg-white'}`}
                        >
                          <span className="flex items-baseline justify-between gap-3 text-sm font-semibold text-[#1B4332]">
                            <span>{isRtl ? svc.labelAr : svc.labelEn}</span>
                            <span className="font-display text-xs font-medium text-[#8C6D37] tabular-nums">
                              {isRtl ? svc.priceNoteAr : svc.priceNoteEn}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Urgency */}
                <div className="space-y-3 border-t border-dotted border-[#1B4332]/25 pt-5">
                  <SectionLabel required>{isRtl ? 'موعد السفر' : 'Travel timing'}</SectionLabel>
                  <div className="flex flex-wrap items-center gap-5">
                    {[
                      { id: 'ASAP', en: 'Urgent', ar: 'عاجل' },
                      { id: 'Within 1 Month', en: 'Within 1 month', ar: 'خلال شهر' },
                      { id: '2-3 Months', en: '2–3 months', ar: '٢–٣ أشهر' },
                      { id: 'Exploring', en: 'Just exploring', ar: 'أستكشف فقط' },
                    ].map(u => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => updateData({ urgency: u.id })}
                        aria-pressed={data.urgency === u.id}
                        className={`text-sm transition-colors cursor-pointer ${
                          data.urgency === u.id
                            ? 'font-semibold text-[#1B4332] underline underline-offset-[6px]'
                            : 'text-[#5D6B64] hover:text-[#1B4332]'
                        }`}
                      >
                        {isRtl ? u.ar : u.en}
                      </button>
                    ))}
                  </div>
                  {errors.urgency && <ErrorMessage>{errors.urgency}</ErrorMessage>}
                </div>

              </div>
            )}

            {/* ── STEP 2 ── */}
            {step === 2 && (
              <div className="p-6 sm:p-10">

                {/* Step header */}
                <div className="space-y-2 border-b border-dotted border-[#1B4332]/25 pb-5">
                  <h2 className="type-h3">
                    {isRtl ? 'بيانات الاتصال.' : 'Contact details.'}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5D6B64]">
                    {isRtl
                      ? 'أدخل بياناتك لعرض تقدير التكلفة وتفعيل متابعة المنسق.'
                      : 'Enter your details to see the cost estimate and activate coordinator support.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">

                  {/* Contact Inputs */}
                  <div className="space-y-5">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-sans">
                      {isRtl ? 'بيانات الاتصال الخاصة بك' : 'Your Contact Details'}
                    </h3>

                    <InputField id="fullName" label={isRtl ? 'الاسم الكامل' : 'Full Name'} required
                      placeholder={isRtl ? 'مثال: أحمد العتيبي' : 'e.g. Ahmed Al-Hadi'}
                      value={data.fullName} onChange={v => updateData({ fullName: v })} error={errors.fullName} />

                    <CountrySelectorField id="country" label={isRtl ? 'بلد الإقامة' : 'Country of Residence'} required
                      placeholder={isRtl ? 'اختر بلد الإقامة...' : 'Select your country...'}
                      value={data.country} onChange={v => updateData({ country: v })} error={errors.country} isRtl={isRtl} />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <InputField id="email" label={isRtl ? 'البريد الإلكتروني' : 'Email Address'} required type="email"
                        placeholder="patient@example.com"
                        value={data.email} onChange={v => updateData({ email: v })} error={errors.email} />

                      <InputField id="phone" label={isRtl ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'} required type="tel"
                        placeholder="+968 9900 0000"
                        value={data.phone} onChange={v => updateData({ phone: v })} error={errors.phone} />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700 font-sans">
                        {isRtl ? 'أي ملاحظات أو طلبات خاصة' : 'Any Special Requirements / Notes'}
                      </label>
                      <textarea rows={3}
                        className="w-full px-4 py-3.5 rounded-2xl border-2 border-[#1B4332]/8 text-sm bg-slate-50/50 focus:outline-none focus:bg-white focus:border-[#2D6A4F]/60 transition-all resize-none font-sans text-slate-800 placeholder-slate-400 hover:border-[#1B4332]/8"
                        placeholder={isRtl ? 'شروط غذائية خاصة، احتياج كرسي متحرك، إلخ...' : 'e.g. Wheelchair access needed, special halal diet options, etc...'}
                        value={data.additionalNotes} onChange={e => updateData({ additionalNotes: e.target.value })} />
                    </div>

                    {/* Security badge */}
                    <div className="flex gap-3 items-start p-4 rounded-2xl bg-slate-50 border border-[#1B4332]/8">
                      <Lock aria-hidden="true" className="h-4 w-4 shrink-0 text-[#2D6A4F]" />
                      <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">
                        {isRtl
                          ? 'تشفير آمن للبيانات وسرية طبية تامة. يتم مراجعة تقاريرك الطبية ومعلوماتك حصرياً من قبل منسقينا الطبيين والأطباء الاستشاريين في كيرلا.'
                          : 'Secure data encryption & absolute medical confidentiality. Your files are shared exclusively with licensed clinical coordinators and partner doctors in Kerala.'}
                      </p>
                    </div>
                  </div>

                  {/* Cost Breakdown Panel */}
                  <div className="space-y-4">

                    {/* Estimate card */}
                    <div className="relative overflow-hidden rounded-2xl bg-[#1B4332]">
                      <div className="relative p-6 space-y-5">
                        {/* Header */}
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#D4A96A]/20 flex items-center justify-center">
                            <DollarSign className="h-4.5 w-4.5 text-[#D4A96A]" />
                          </div>
                          <h3 className="text-sm font-bold text-white font-sans tracking-wide">
                            {isRtl ? 'التقدير المبدئي للتكاليف' : 'Preliminary Cost Breakdown'}
                          </h3>
                        </div>

                        {/* Line items */}
                        <div className="space-y-0 divide-y divide-white/[0.06]">
                          <CostRow
                            label={isRtl ? `علاج ${SPECIALITIES.find(s => s.id === data.speciality)?.labelAr || data.speciality || 'محدد'}` : `${data.speciality || 'Selected'} Procedure`}
                            value={`${fmt(costEstimate.treatmentMin)} – ${fmt(costEstimate.treatmentMax)}`}
                          />
                          {data.accommodationType !== 'none' && (
                            <CostRow
                              label={isRtl ? `الإقامة × ${data.totalDays} ليلة` : `Accommodation × ${data.totalDays} nights`}
                              value={fmt(costEstimate.accommodation)}
                            />
                          )}
                          {costEstimate.addons > 0 && (
                            <CostRow
                              label={isRtl ? 'الخدمات الإضافية والوجبات' : 'Selected Add-ons'}
                              value={fmt(costEstimate.addons)}
                            />
                          )}
                          <CostRow
                            label={isRtl ? 'رسوم التنسيق والترجمة' : 'Coordination & Support'}
                            value={isRtl ? 'مجاني' : 'Free'}
                            highlight="emerald"
                          />
                        </div>

                        {/* Total */}
                        <div className="rounded-2xl p-4 mt-1" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                          <div className="flex items-center justify-between">
                            <span className="eyebrow">
                              {isRtl ? 'المجموع التقديري' : 'Est. Total Range'}
                            </span>
                          </div>
                          <div className="mt-2 flex items-baseline gap-1 flex-wrap">
                            <span className="text-2xl font-bold text-[#D4A96A] font-sans leading-none">
                              {fmt(costEstimate.totalMin)}
                            </span>
                            <span className="text-base font-bold text-[#D4A96A]/70 font-sans">–</span>
                            <span className="text-2xl font-bold text-[#D4A96A] font-sans leading-none">
                              {fmt(costEstimate.totalMax)}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-1.5 font-sans">
                            {isRtl ? 'تقدير أولي — يُؤكد بعد المراجعة الطبية' : 'Preliminary range — confirmed after medical review'}
                          </p>
                        </div>

                        {/* Disclaimer */}
                        <div className="flex gap-2.5 items-start p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                          <AlertCircle className="h-3.5 w-3.5 text-[#D4A96A] shrink-0 mt-0.5" />
                          <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                            {isRtl
                              ? 'هذا التقدير مبدئي لحساب التكلفة التقريبية. يتم إرسال خطة علاجية مؤكدة بالأسعار بعد مراجعة الأطباء للتقارير والأشعة.'
                              : 'Preliminary range. A confirmed medical quote will be issued by the hospital after specialists review your medical files.'}
                          </p>
                        </div>

                        {/* Zero markup badge */}
                        <div className="flex gap-2.5 items-center p-4 rounded-xl" style={{ background: 'rgba(74, 222, 128, 0.05)', border: '1px solid rgba(74, 222, 128, 0.15)' }}>
                          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                          <p className="text-[10px] text-emerald-400 font-sans font-medium">
                            {isRtl
                              ? 'لا توجد أي رسوم أو عمولات خفية. الأسعار تدفع للمستشفيات الشريكة مباشرة.'
                              : 'Zero markups. You pay partner JCI/NABH hospitals directly.'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Guarantee */}
                    <div className="space-y-2 border-t border-dotted border-[#1B4332]/25 pt-4 text-xs leading-relaxed text-[#5D6B64]">
                      <h4 className="font-semibold text-[#1B4332]">
                        {isRtl ? 'الأسعار المؤسسية أقل بـ ١٥–٢٠٪.' : 'Institutional rates are 15–20% below direct booking.'}
                      </h4>
                      <p>
                        {isRtl ? 'دفع مباشر للمستشفى · بدون رسوم خفية.' : 'Direct hospital billing · no hidden fees.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-dotted border-[#1B4332]/25 py-5">
              {step > 1 ? (
                <button type="button" onClick={goPrev}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]">
                  {isRtl ? <ChevronRight className="h-4 w-4 shrink-0" /> : <ChevronLeft className="h-4 w-4 shrink-0" />}
                  {isRtl ? 'السابق' : 'Back'}
                </button>
              ) : <div />}
            
              {step < TOTAL_STEPS ? (
                <button type="button" onClick={goNext}
                  className="bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold px-8 py-3 rounded-lg text-sm transition-colors duration-200 flex items-center gap-2 cursor-pointer min-h-[44px] font-sans">
                  {isRtl ? 'التالي' : 'Continue to Quote'}
                  {isRtl ? <ChevronLeft className="h-4.5 w-4.5 shrink-0" /> : <ChevronRight className="h-4.5 w-4.5 shrink-0" />}
                </button>
              ) : (
                <button type="button" onClick={handleSubmit}
                  className="bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold px-8 py-3.5 rounded-lg text-sm sm:text-base transition-colors duration-200 flex items-center gap-2.5 cursor-pointer min-h-[48px] font-sans"
                >
                  <Mail className="h-5 w-5 shrink-0" />
                  <span>{isRtl ? 'إرسال طلب تقدير التكلفة' : 'Submit for Free Quote'}</span>
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// ── Helper Components ──────────────────────────────────────────

function SectionLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-semibold text-slate-700 font-sans">
      {children}{required && <span className="text-red-400 ms-0.5">*</span>}
    </label>
  );
}

function ErrorMessage({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-red-500 text-xs font-semibold font-sans flex items-center gap-1.5 mt-1">
      <span className="w-1 h-1 rounded-full bg-red-500 shrink-0" />
      {children}
    </p>
  );
}

function InputField({ id, label, required, placeholder, value, onChange, error, type = 'text' }: {
  id: string; label: string; required?: boolean; placeholder: string;
  value: string; onChange: (v: string) => void; error?: string; type?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700 font-sans">
        {label}{required && <span className="text-red-400 ms-0.5">*</span>}
      </label>
      <input id={id} type={type}
        className={`w-full rounded-none border-0 border-b border-dotted bg-transparent py-3 text-base text-[#1B4332] placeholder-[#5D6B64] focus:border-[#1B4332] focus:outline-none focus:ring-0 ${
          error ? 'border-red-300' : 'border-[#1B4332]/25'
        }`}
        placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </div>
  );
}

function CostRow({ label, value, muted, highlight }: {
  label: string; value: string; muted?: boolean; highlight?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 font-sans gap-4">
      <span className="text-slate-400 text-xs leading-snug flex-1">{label}</span>
      <span className={`font-bold text-sm shrink-0 ${
        highlight === 'emerald' ? 'text-emerald-400' : muted ? 'text-slate-500' : 'text-white'
      }`}>{value}</span>
    </div>
  );
}

// ── Country Selector ──────────────────────────────────────────

interface Country {
  code: string;
  nameEn: string;
  nameAr: string;
  flag: string;
}

const COUNTRIES: Country[] = [
  { code: 'OM', nameEn: 'Oman',                   nameAr: 'عُمان',                        flag: '🇴🇲' },
  { code: 'SA', nameEn: 'Saudi Arabia',            nameAr: 'المملكة العربية السعودية',     flag: '🇸🇦' },
  { code: 'AE', nameEn: 'United Arab Emirates',    nameAr: 'الإمارات العربية المتحدة',     flag: '🇦🇪' },
  { code: 'QA', nameEn: 'Qatar',                   nameAr: 'قطر',                          flag: '🇶🇦' },
  { code: 'KW', nameEn: 'Kuwait',                  nameAr: 'الكويت',                       flag: '🇰🇼' },
  { code: 'BH', nameEn: 'Bahrain',                 nameAr: 'البحرين',                      flag: '🇧🇭' },
  { code: 'YE', nameEn: 'Yemen',                   nameAr: 'اليمن',                        flag: '🇾🇪' },
  { code: 'IQ', nameEn: 'Iraq',                    nameAr: 'العراق',                       flag: '🇮🇶' },
  { code: 'JO', nameEn: 'Jordan',                  nameAr: 'الأردن',                       flag: '🇯🇴' },
  { code: 'EG', nameEn: 'Egypt',                   nameAr: 'مصر',                          flag: '🇪🇬' },
  { code: 'SD', nameEn: 'Sudan',                   nameAr: 'السودان',                      flag: '🇸🇩' },
  { code: 'NG', nameEn: 'Nigeria',                 nameAr: 'نيجيريا',                      flag: '🇳🇬' },
  { code: 'KE', nameEn: 'Kenya',                   nameAr: 'كينيا',                        flag: '🇰🇪' },
  { code: 'GB', nameEn: 'United Kingdom',          nameAr: 'المملكة المتحدة',              flag: '🇬🇧' },
  { code: 'DE', nameEn: 'Germany',                 nameAr: 'ألمانيا',                      flag: '🇩🇪' },
  { code: 'FR', nameEn: 'France',                  nameAr: 'فرنسا',                        flag: '🇫🇷' },
  { code: 'OTHER', nameEn: 'Other Country',        nameAr: 'بلد آخر',                      flag: '🌐' },
];

function CountrySelectorField({ id, label, required, placeholder, value, onChange, error, isRtl }: {
  id: string; label: string; required?: boolean; placeholder: string;
  value: string; onChange: (v: string) => void; error?: string; isRtl: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchRef.current) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const filteredCountries = useMemo(() => {
    if (!search) return COUNTRIES;
    return COUNTRIES.filter(c =>
      c.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      c.nameAr.includes(search)
    );
  }, [search]);

  const selectedCountry = COUNTRIES.find(c =>
    (isRtl ? c.nameAr : c.nameEn) === value || c.nameEn === value || c.nameAr === value
  );

  return (
    <div className="space-y-2 relative" ref={dropdownRef}>
      <label className="block text-sm font-semibold text-slate-700 font-sans">
        {label}{required && <span className="text-red-400 ms-0.5">*</span>}
      </label>

      {/* Trigger */}
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-none border-0 border-b border-dotted bg-transparent py-3 text-base text-[#1B4332] transition-colors ${
          error ? 'border-red-300' : isOpen ? 'border-[#1B4332]' : 'border-[#1B4332]/25 hover:border-[#1B4332]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xl leading-none shrink-0">
            {selectedCountry ? selectedCountry.flag : '🌐'}
          </span>
          <span className={`truncate font-sans ${value ? 'text-slate-800 font-semibold' : 'text-slate-400 font-normal'}`}>
            {value || placeholder}
          </span>
        </div>
        <ChevronDown className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute inset-x-0 mt-1.5 bg-white border border-[#1B4332]/8 rounded-2xl z-50 overflow-hidden" style={{ animation: 'slideDown 0.15s ease-out' }}>
          {/* Search bar */}
          <div className="p-4 border-b border-dotted border-[#1B4332]/25">
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                ref={searchRef}
                type="text"
                placeholder={isRtl ? 'ابحث عن بلد...' : 'Search country...'}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full ps-9 pe-3 py-2.5 bg-slate-50 border border-[#1B4332]/8 rounded-xl text-sm focus:outline-none focus:border-[#2D6A4F]/60 focus:bg-white text-slate-800 font-sans placeholder-slate-400 transition-all"
              />
            </div>
          </div>

          {/* Country list */}
          <div className="overflow-y-auto max-h-52 py-1">
            {filteredCountries.length > 0 ? (
              filteredCountries.map(country => {
                const countryVal = isRtl ? country.nameAr : country.nameEn;
                const isSelected = value === countryVal;
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => {
                      onChange(countryVal);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className={`w-full px-4 py-2.5 flex items-center justify-between text-start transition-colors cursor-pointer font-sans ${
                      isSelected
                        ? 'bg-emerald-50 text-[#1B4332]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg leading-none">{country.flag}</span>
                      <span className={`text-sm ${isSelected ? 'font-bold' : 'font-medium'}`}>
                        {isRtl ? country.nameAr : country.nameEn}
                      </span>
                    </div>
                    {isSelected && (
                      <CheckCircle className="h-4 w-4 text-[#2D6A4F] shrink-0" />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="px-4 py-6 text-sm text-slate-400 font-sans text-center">
                <Globe className="h-6 w-6 mx-auto mb-2 text-slate-300" />
                {isRtl ? 'لم يتم العثور على نتائج' : 'No countries found'}
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-6px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
      `}</style>
    </div>
  );
}
