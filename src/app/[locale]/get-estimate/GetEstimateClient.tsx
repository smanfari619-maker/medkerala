'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { SITE_CONFIG } from '@/lib/config';
import { INDICATIVE_PRICING, PRICING_DISCLAIMER } from '@/lib/pricing';
import { submitEnquiry } from '@/app/actions/enquiry';
import {
  User, Stethoscope, DollarSign, CheckCircle, MessageCircle, ChevronRight, ChevronLeft,
  AlertCircle, Mail, ShieldCheck, HeartPulse, Activity, Sparkles, Baby, Sprout, Brain,
  Shield, PlusCircle, Eye, ChevronDown, Search, Globe, Clock, Zap, CheckCircle2, FileText, Lock, Check, Minus, Plus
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
  Cardiac:          { min: INDICATIVE_PRICING.cardiac.keralaMin,          max: INDICATIVE_PRICING.cardiac.keralaMax,          suggestedDays: INDICATIVE_PRICING.cardiac.suggestedDays },
  Orthopaedics:     { min: INDICATIVE_PRICING.orthopaedics.keralaMin,     max: INDICATIVE_PRICING.orthopaedics.keralaMax,     suggestedDays: INDICATIVE_PRICING.orthopaedics.suggestedDays },
  Dental:           { min: INDICATIVE_PRICING.dental.keralaMin,           max: INDICATIVE_PRICING.dental.keralaMax,           suggestedDays: INDICATIVE_PRICING.dental.suggestedDays },
  Ayurveda:         { min: INDICATIVE_PRICING.ayurveda.keralaMin,         max: INDICATIVE_PRICING.ayurveda.keralaMax,         suggestedDays: INDICATIVE_PRICING.ayurveda.suggestedDays },
  Fertility:        { min: INDICATIVE_PRICING.fertility.keralaMin,        max: INDICATIVE_PRICING.fertility.keralaMax,        suggestedDays: INDICATIVE_PRICING.fertility.suggestedDays },
  Neurology:        { min: INDICATIVE_PRICING.neurosurgery.keralaMin,     max: INDICATIVE_PRICING.neurosurgery.keralaMax,     suggestedDays: INDICATIVE_PRICING.neurosurgery.suggestedDays },
  Oncology:         { min: INDICATIVE_PRICING.oncology.keralaMin,         max: INDICATIVE_PRICING.oncology.keralaMax,         suggestedDays: INDICATIVE_PRICING.oncology.suggestedDays },
  Gastroenterology: { min: INDICATIVE_PRICING.gastroenterology.keralaMin, max: INDICATIVE_PRICING.gastroenterology.keralaMax, suggestedDays: INDICATIVE_PRICING.gastroenterology.suggestedDays },
  Ophthalmology:    { min: INDICATIVE_PRICING.ophthalmology.keralaMin,    max: INDICATIVE_PRICING.ophthalmology.keralaMax,    suggestedDays: INDICATIVE_PRICING.ophthalmology.suggestedDays },
  Other:            { min: INDICATIVE_PRICING.other.keralaMin,            max: INDICATIVE_PRICING.other.keralaMax,            suggestedDays: INDICATIVE_PRICING.other.suggestedDays },
};

const SPECIALITIES = [
  { id: 'Cardiac',          labelEn: 'Cardiac / Heart',          labelAr: 'القلب والشرايين',     icon: HeartPulse },
  { id: 'Orthopaedics',     labelEn: 'Joint Replacement',        labelAr: 'العظام والمفاصل',     icon: Activity },
  { id: 'Dental',           labelEn: 'Dental Care',              labelAr: 'طب الأسنان',          icon: Sparkles },
  { id: 'Fertility',        labelEn: 'IVF / Fertility',          labelAr: 'أطفال الأنابيب',      icon: Baby },
  { id: 'Ayurveda',         labelEn: 'Ayurveda / Wellness',      labelAr: 'الأيورفيدا',          icon: Sprout },
  { id: 'Neurology',        labelEn: 'Neurology',                labelAr: 'الأعصاب',             icon: Brain },
  { id: 'Oncology',         labelEn: 'Oncology / Cancer',        labelAr: 'الأورام والسرطان',    icon: Shield },
  { id: 'Gastroenterology', labelEn: 'Liver Transplant & Hepatobiliary', labelAr: 'زراعة الكبد والقنوات المرارية', icon: Stethoscope },
  { id: 'Ophthalmology',    labelEn: 'Ophthalmology / Eye',      labelAr: 'العيون والليزك',       icon: Eye },
  { id: 'Other',            labelEn: 'Other Speciality',         labelAr: 'تخصص آخر',            icon: PlusCircle },
];

const ADDON_SERVICES: AddonService[] = [
  { id: 'pickup',     labelEn: 'Airport Pickup & Dropoff',         labelAr: 'الاستقبال والإرجاع من المطار',     priceNoteEn: 'Quoted in package', priceNoteAr: 'ضمن الباقة',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'translator', labelEn: 'Arabic Medical Translator',         labelAr: 'مترجم طبي للغة العربية',          priceNoteEn: 'Quoted in package', priceNoteAr: 'ضمن الباقة',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'visa',       labelEn: 'Hospital Visa Invitation Letter',   labelAr: 'خطاب دعوة التأشيرة',             priceNoteEn: 'Quoted in package', priceNoteAr: 'ضمن الباقة',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'sim',        labelEn: 'Local Indian SIM Card on Arrival',  labelAr: 'شريحة اتصال هندية عند الوصول',   priceNoteEn: 'Quoted in package', priceNoteAr: 'ضمن الباقة',  costPerDay: 0,  costFixed: 0,   isIncluded: true  },
  { id: 'meals',      labelEn: 'Daily Meal Arrangement',            labelAr: 'ترتيب الوجبات اليومية',           priceNoteEn: 'from ~$20/day', priceNoteAr: 'من ~٢٠ دولار/يوم', costPerDay: 20, costFixed: 0,   isIncluded: false },
  { id: 'tour',       labelEn: 'Kerala Sightseeing Tour (1 Day)',   labelAr: 'جولة سياحية في كيرلا (يوم كامل)', priceNoteEn: 'from ~$250 base', priceNoteAr: 'تبدأ من ~٢٥٠ دولار', costPerDay: 0,  costFixed: 250, isIncluded: false },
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
                    {isRtl ? 'مشاركة هذه التقارير تساعد أطباء المستشفيات الشريكة على تقديم تقييم أولي دقيق' : 'Having these ready helps partner hospital specialists give an accurate assessment'}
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
                  <span>{isRtl ? 'تُشارك بياناتك الطبية فقط مع المستشفيات الشريكة التي تختارها' : 'Your medical details are encrypted and shared only with selected partner hospitals'}</span>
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

          {/* Clear Step Progress */}
          <div className="mb-8 space-y-3">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="font-semibold text-[#1B4332]">
                {isRtl ? `الخطوة ${step} من ${TOTAL_STEPS}` : `Step ${step} of ${TOTAL_STEPS}`}
                <span className="ms-2 font-normal text-[#4A5C52]">
                  — {isRtl ? (step === 1 ? 'احتياجاتك الطبية' : 'بيانات التواصل والتقدير') : (step === 1 ? 'Your needs' : 'Contact & estimate')}
                </span>
              </span>
              <span className="text-xs font-medium text-[#5D6B64]">
                {isRtl ? 'يستغرق دقيقة واحدة' : 'Takes ~1 minute'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2" aria-hidden="true">
              <div className={`h-1.5 rounded-full transition-colors ${step >= 1 ? 'bg-[#1B4332]' : 'bg-[#1B4332]/15'}`} />
              <div className={`h-1.5 rounded-full transition-colors ${step >= 2 ? 'bg-[#1B4332]' : 'bg-[#1B4332]/15'}`} />
            </div>
          </div>

          {/* Friendly WhatsApp Shortcut */}
          <div className="mb-8 flex flex-col gap-3 rounded-xl border border-[#1B4332]/15 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-[#3D4A43]">
              {isRtl
                ? 'تفضل عدم تعبئة النموذج؟ راسلنا عبر واتساب وسنساعدك خطوة بخطوة.'
                : 'Prefer not to fill a form? Message us on WhatsApp and we will guide you step by step.'}
            </p>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(isRtl ? 'مرحباً علاج في كيرلا، أحتاج مساعدة في طلب تقدير التكلفة.' : 'Hello TreatInKerala, I would like help getting a treatment cost estimate.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#1B4332]/25 bg-[#FAF7F2] px-4 py-2 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isRtl ? 'واتساب' : 'Ask on WhatsApp'}</span>
            </a>
          </div>

          {/* Main Form Card */}
          <div dir={isRtl ? 'rtl' : 'ltr'}>

            {/* ── STEP 1 ── */}
            {step === 1 && (
              <div className="space-y-9">

                {/* Step header */}
                <div className="space-y-1.5 border-b border-[#1B4332]/15 pb-5">
                  <h2 className="type-h3">
                    {isRtl ? 'حالتك الطبية وتفضيلاتك.' : 'Medical needs.'}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#3D4A43]">
                    {isRtl
                      ? 'اضغط على الخيارات المناسبة لك لبدء حساب التكلفة التقديرية.'
                      : 'Tap the options that match your care. You can change any choice anytime.'}
                  </p>
                </div>

                {/* Speciality */}
                <div className="space-y-3">
                  <SectionLabel required>{isRtl ? 'التخصص الطبي (اختر واحداً)' : 'Medical speciality (choose one)'}</SectionLabel>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {SPECIALITIES.map(sp => {
                      const active = data.speciality === sp.id;
                      const Icon = sp.icon;
                      return (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => updateData({ speciality: sp.id })}
                          aria-pressed={active}
                          className={`flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-[15px] leading-snug transition-all cursor-pointer ${
                            active
                              ? 'border-[#1B4332] bg-[#1B4332] font-semibold text-white shadow-xs'
                              : 'border-[#1B4332]/20 bg-white text-[#1B4332] hover:border-[#1B4332]/50 hover:bg-[#FAF7F2]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#D4A96A]' : 'text-[#2D6A4F]'}`} aria-hidden="true" />
                            <span>{isRtl ? sp.labelAr : sp.labelEn}</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active ? 'border-[#D4A96A] bg-[#D4A96A] text-[#1B4332]' : 'border-[#1B4332]/30 bg-transparent'
                            }`}
                          >
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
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
                  <p className="text-[13px] text-[#4A5C52]">
                    {isRtl
                      ? 'اكتب ببساطة ما تشعر به أو اسم العملية المطلوبة — لا يشترط استخدام مصطلحات طبية.'
                      : 'Write in simple words what you need — medical terms are not required.'}
                  </p>
                  <textarea
                    rows={3}
                    className={`w-full resize-y rounded-xl border bg-white px-4 py-3.5 text-base leading-relaxed text-[#1B4332] placeholder-[#5D6B64]/80 focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15 ${
                      errors.conditionDetail ? 'border-red-400' : 'border-[#1B4332]/25'
                    }`}
                    placeholder={isRtl ? 'مثال: أحتاج استبدال مفصل الركبة منذ سنتين…' : 'e.g. Need a knee replacement after two years of joint pain…'}
                    value={data.conditionDetail}
                    onChange={e => updateData({ conditionDetail: e.target.value })}
                  />
                  {errors.conditionDetail && <ErrorMessage>{errors.conditionDetail}</ErrorMessage>}
                </div>

                {/* Stay & companions — clear +/- steppers */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <SectionLabel>{isRtl ? 'أيام الإقامة المتوقعة' : 'Expected stay in Kerala'}</SectionLabel>
                    <div className="flex items-center justify-between rounded-xl border border-[#1B4332]/25 bg-white p-1.5">
                      <button
                        type="button"
                        aria-label={isRtl ? 'تقليل الأيام' : 'Decrease days'}
                        onClick={() => updateData({ totalDays: Math.max(3, data.totalDays - 1) })}
                        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1B4332]/20 bg-[#FAF7F2] text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="font-display text-base font-semibold text-[#1B4332] tabular-nums">
                        {data.totalDays} {isRtl ? 'يوم' : 'days'}
                      </span>
                      <button
                        type="button"
                        aria-label={isRtl ? 'زيادة الأيام' : 'Increase days'}
                        onClick={() => updateData({ totalDays: Math.min(90, data.totalDays + 1) })}
                        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1B4332]/20 bg-[#FAF7F2] text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-[13px] text-[#4A5C52]">
                      {isRtl
                        ? 'مدة مقترحة حسب التخصص — يمكنك تعديلها بزر + أو -.'
                        : 'Typical for this speciality — tap − or + to change.'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <SectionLabel>{isRtl ? 'عدد المرافقين' : 'Family companions'}</SectionLabel>
                    <div className="flex items-center justify-between rounded-xl border border-[#1B4332]/25 bg-white p-1.5">
                      <button
                        type="button"
                        aria-label={isRtl ? 'تقليل المرافقين' : 'Decrease companions'}
                        onClick={() => updateData({ companions: Math.max(0, data.companions - 1) })}
                        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1B4332]/20 bg-[#FAF7F2] text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="font-display text-base font-semibold text-[#1B4332] tabular-nums">
                        {data.companions} {isRtl ? (data.companions === 1 ? 'مرافق' : 'مرافقين') : data.companions === 1 ? 'companion' : 'companions'}
                      </span>
                      <button
                        type="button"
                        aria-label={isRtl ? 'زيادة المرافقين' : 'Increase companions'}
                        onClick={() => updateData({ companions: Math.min(10, data.companions + 1) })}
                        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1B4332]/20 bg-[#FAF7F2] text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-[13px] text-[#4A5C52]">
                      {isRtl
                        ? 'عدد الأشخاص المسافرين مع المريض.'
                        : 'Number of family members travelling with you.'}
                    </p>
                  </div>
                </div>

                {/* Accommodation */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <SectionLabel required>{isRtl ? 'فئة السكن (اختر واحداً)' : 'Accommodation (choose one)'}</SectionLabel>
                    <p className="text-[13px] text-[#4A5C52]">
                      {isRtl
                        ? 'سنضمّن خيارات الإقامة والأسعار الدقيقة في العرض المكتوب لك.'
                        : 'We will include matching stay options and prices in your written proposal.'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { id: 'apartment' as const, titleEn: 'Patient serviced suite', titleAr: 'شقة مفروشة للمرضى', descEn: 'Furnished, with kitchen access', descAr: 'مجهزة بالكامل مع مطبخ' },
                      { id: 'budget' as const, titleEn: '3-star hotel', titleAr: 'فندق ٣ نجوم', descEn: 'Standard rooms near the hospital', descAr: 'غرف قياسية قرب المستشفى' },
                      { id: 'premium' as const, titleEn: '4/5-star hotel', titleAr: 'فندق ٤-٥ نجوم', descEn: 'Luxury hotel with room service', descAr: 'فندق فاخر مع خدمة الغرف' },
                      { id: 'none' as const, titleEn: 'I will book my own', titleAr: 'سأحجز بنفسي', descEn: 'We coordinate transport to your address', descAr: 'ننسق النقل إلى عنوانك' },
                    ].map((tier) => {
                      const active = data.accommodationType === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => updateData({ accommodationType: tier.id })}
                          aria-pressed={active}
                          className={`flex items-start gap-3 rounded-xl border p-4 text-start transition-all cursor-pointer ${
                            active
                              ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-xs'
                              : 'border-[#1B4332]/20 bg-white text-[#1B4332] hover:border-[#1B4332]/50 hover:bg-[#FAF7F2]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active ? 'border-[#D4A96A] bg-[#D4A96A] text-[#1B4332]' : 'border-[#1B4332]/30 bg-transparent'
                            }`}
                          >
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                          <span className="flex min-w-0 flex-1 flex-col gap-1">
                            <span className="text-[15px] font-semibold">
                              {isRtl ? tier.titleAr : tier.titleEn}
                            </span>
                            <span className={`text-[13px] leading-relaxed ${active ? 'text-white/85' : 'text-[#3D4A43]'}`}>
                              {isRtl ? tier.descAr : tier.descEn}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Logistics: separated clearly into package-quoted vs optional clickable add-ons */}
                <div className="space-y-5 border-t border-[#1B4332]/15 pt-6">
                  <div className="space-y-2.5">
                    <SectionLabel>{isRtl ? 'خدمات تُنسَّق ضمن باقاتنا' : 'Available in our concierge packages'}</SectionLabel>
                    <p className="text-[13px] text-[#4A5C52]">
                      {isRtl
                        ? 'هذه الخدمات لا تحتاج اختياراً الآن — سنوضح تكلفتها بدقة في عرض الباقة.'
                        : 'No need to select these now — their pricing is listed clearly in your written quote.'}
                    </p>
                    <ul className="grid grid-cols-1 gap-2 rounded-xl border border-[#1B4332]/12 bg-[#F3EFE8] p-4 sm:grid-cols-2">
                      {ADDON_SERVICES.filter(s => s.isIncluded).map(svc => (
                        <li key={svc.id} className="flex items-center gap-2 text-sm text-[#2C3E35]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2D6A4F]" aria-hidden="true" />
                          <span>{isRtl ? svc.labelAr : svc.labelEn}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <SectionLabel>{isRtl ? 'إضافات اختيارية (اضغط لإضافتها)' : 'Optional extras (tap to add)'}</SectionLabel>
                      <p className="text-[13px] text-[#4A5C52]">
                        {isRtl
                          ? 'أخبرنا بما تحتاجه وسنضيف تكلفته إلى العرض النهائي.'
                          : 'Let us know what you need and we will price it in your proposal.'}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {ADDON_SERVICES.filter(s => !s.isIncluded).map(svc => {
                        const checked = data.selectedServices.includes(svc.id);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleService(svc.id)}
                            aria-pressed={checked}
                            className={`flex min-h-[54px] items-center gap-3 rounded-xl border p-4 text-start transition-all cursor-pointer ${
                              checked
                                ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-xs'
                                : 'border-[#1B4332]/20 bg-white text-[#1B4332] hover:border-[#1B4332]/50 hover:bg-[#FAF7F2]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                checked ? 'border-[#D4A96A] bg-[#D4A96A] text-[#1B4332]' : 'border-[#1B4332]/35 bg-transparent'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                            </span>
                            <span className="text-sm font-semibold">
                              {isRtl ? svc.labelAr : svc.labelEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Urgency — clear selectable radio buttons */}
                <div className="space-y-3 border-t border-[#1B4332]/15 pt-6">
                  <SectionLabel required>{isRtl ? 'متى تخطط للسفر؟ (اختر واحداً)' : 'When do you plan to travel? (choose one)'}</SectionLabel>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { id: 'ASAP', en: 'Urgent', ar: 'عاجل' },
                      { id: 'Within 1 Month', en: 'Within 1 month', ar: 'خلال شهر' },
                      { id: '2-3 Months', en: '2–3 months', ar: '٢–٣ أشهر' },
                      { id: 'Exploring', en: 'Just exploring', ar: 'أستكشف فقط' },
                    ].map(u => {
                      const active = data.urgency === u.id;
                      return (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => updateData({ urgency: u.id })}
                          aria-pressed={active}
                          className={`flex min-h-[50px] items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-xs'
                              : 'border-[#1B4332]/20 bg-white text-[#1B4332] hover:border-[#1B4332]/50 hover:bg-[#FAF7F2]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active ? 'border-[#D4A96A] bg-[#D4A96A] text-[#1B4332]' : 'border-[#1B4332]/35 bg-transparent'
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </span>
                          <span>{isRtl ? u.ar : u.en}</span>
                        </button>
                      );
                    })}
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
                          ? 'إرسال آمن للبيانات. تُشارك تقاريرك الطبية فقط مع المستشفيات الشريكة والأطباء المعنيين بحالتك في كيرلا.'
                          : 'Encrypted submission. Your details are shared exclusively with your selected partner hospitals and treating specialists in Kerala.'}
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
                            label={isRtl ? 'باقة التنسيق والكونسيرج' : 'Coordination & Concierge'}
                            value={isRtl ? 'تُحدد مسبقاً' : 'Quoted upfront'}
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
                        {isRtl ? PRICING_DISCLAIMER.ar : PRICING_DISCLAIMER.en}
                      </h4>
                      <p>
                        {isRtl ? 'دفع مباشر للمستشفى · باقات تنسيق واضحة مسبقاً.' : 'Direct hospital billing · upfront coordination package fees.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#1B4332]/15 py-6">
              {step > 1 ? (
                <button type="button" onClick={goPrev}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#1B4332]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF7F2]">
                  {isRtl ? <ChevronRight className="h-4 w-4 shrink-0" /> : <ChevronLeft className="h-4 w-4 shrink-0" />}
                  {isRtl ? 'السابق' : 'Back'}
                </button>
              ) : <div />}
            
              {step < TOTAL_STEPS ? (
                <button type="button" onClick={goNext}
                  className="flex min-h-[50px] cursor-pointer items-center gap-2 rounded-xl bg-[#1B4332] px-8 py-3 text-base font-bold text-white transition-colors duration-200 hover:bg-[#2D6A4F] font-sans">
                  {isRtl ? 'التالي: بيانات التواصل' : 'Continue to Contact Details'}
                  {isRtl ? <ChevronLeft className="h-5 w-5 shrink-0" /> : <ChevronRight className="h-5 w-5 shrink-0" />}
                </button>
              ) : (
                <button type="button" onClick={handleSubmit}
                  className="flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-xl bg-[#1B4332] px-8 py-3.5 text-base font-bold text-white transition-colors duration-200 hover:bg-[#2D6A4F] font-sans"
                >
                  <Mail className="h-5 w-5 shrink-0" />
                  <span>{isRtl ? 'إرسال طلب تقدير التكلفة' : 'Submit Estimate Request'}</span>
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
    <label className="block text-[15px] font-semibold text-[#1B4332] font-sans">
      {children}{required && <span className="text-red-500 ms-0.5">*</span>}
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
      <label htmlFor={id} className="block text-[15px] font-semibold text-[#1B4332] font-sans">
        {label}{required && <span className="text-red-500 ms-0.5">*</span>}
      </label>
      <input id={id} type={type}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-[#1B4332] placeholder-[#5D6B64]/80 focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15 ${
          error ? 'border-red-400' : 'border-[#1B4332]/25'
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
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-base text-[#1B4332] transition-colors ${
          error ? 'border-red-400' : isOpen ? 'border-[#1B4332] ring-2 ring-[#1B4332]/15' : 'border-[#1B4332]/25 hover:border-[#1B4332]/50'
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
