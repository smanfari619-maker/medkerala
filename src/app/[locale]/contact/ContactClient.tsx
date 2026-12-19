'use client';

import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { SITE_CONFIG } from '@/lib/config';
import { submitEnquiry } from '@/app/actions/enquiry';
import { Check, ChevronDown, MessageCircle, Phone, Mail } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  phone: z.string().min(8, { message: 'Please enter a valid phone number' }),
  treatmentInterest: z.string().optional(),
  contactPreference: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters' }),
});

type FormData = z.infer<typeof formSchema>;

const TREATMENT_OPTIONS = [
  { id: 'kottakkal', labelEn: 'Kottakkal Ayurveda & AVS', labelAr: 'كوتاكال والأيورفيدا' },
  { id: 'ortho', labelEn: 'Spine & Joint Replacement', labelAr: 'العمود الفقري والمفاصل' },
  { id: 'cardiac', labelEn: 'Cardiac & Bypass Surgery', labelAr: 'جراحة القلب والشرايين' },
  { id: 'dental', labelEn: 'Dental & Implants', labelAr: 'زراعة وتجميل الأسنان' },
  { id: 'fertility', labelEn: 'IVF & Fertility Care', labelAr: 'علاج العقم وأطفال الأنابيب' },
  { id: 'other', labelEn: 'Other / Second Opinion', labelAr: 'استشارة عامة / تخصص آخر' },
];

const fieldClass =
  'w-full rounded-xl border border-[#1B4332]/25 bg-white px-4 py-3 text-base text-[#1B4332] placeholder-[#5D6B64]/80 focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15';

const labelClass = 'mb-2 block text-[15px] font-semibold text-[#1B4332]';

export default function ContactClient() {
  const tForm = useTranslations('Form');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refId, setRefId] = useState('');
  const [contactPref, setContactPref] = useState<'whatsapp' | 'call' | 'email'>('whatsapp');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { contactPreference: 'whatsapp' },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const enrichedMessage = `[Treatment Interest: ${data.treatmentInterest || 'Not Specified'}]
[Preferred Contact Method: ${contactPref.toUpperCase()}]
---------------------------------
${data.message}`;

      const res = await submitEnquiry({
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: enrichedMessage,
      });

      if (res.success && res.referenceId) {
        setRefId(res.referenceId);
        setSubmitted(true);
        reset();
      } else {
        alert(
          isRtl
            ? 'حدث خطأ أثناء إرسال استفسارك. يرجى المحاولة لاحقاً أو مراسلتنا عبر واتساب.'
            : 'Failed to submit your enquiry. Please try again or reach us on WhatsApp.'
        );
      }
    } catch (e) {
      console.error(e);
      alert(
        isRtl
          ? 'حدث خطأ أثناء إرسال استفسارك. يرجى المحاولة لاحقاً أو مراسلتنا عبر واتساب.'
          : 'Failed to submit your enquiry. Please try again or reach us on WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  const contactLines = [
    {
      href: `https://wa.me/${SITE_CONFIG.whatsappRaw}`,
      label: 'WhatsApp',
      value: SITE_CONFIG.phone,
      external: true,
    },
    {
      href: `tel:${SITE_CONFIG.phoneRaw}`,
      label: isRtl ? 'الهاتف' : 'Phone',
      value: SITE_CONFIG.phone,
      external: false,
    },
    {
      href: `mailto:${SITE_CONFIG.email}`,
      label: isRtl ? 'البريد' : 'Email',
      value: SITE_CONFIG.email,
      external: false,
    },
  ];

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <div className="container-site">
        {/* Header */}
        <div className="mb-10 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="max-w-2xl space-y-4">
            <span className="eyebrow">{isRtl ? 'اتصل بنا' : 'Contact'}</span>
            <h1 className="type-hero">
              {isRtl ? 'تحدث مع فريق التنسيق لدينا.' : 'Talk to our coordination team.'}
            </h1>
            <p className="copy max-w-xl">
              {isRtl
                ? 'منسقون في كوزيكود وكوتاكال. تنسيق خطط المستشفيات والترجمة العربية وترتيبات العلاج والإقامة بتسعير واضح مسبقاً.'
                : 'Coordinators in Kozhikode and Kottakkal. Hospital plan coordination, Arabic translation, and travel arrangements with upfront package pricing.'}
            </p>
          </div>

          <div className="rounded-xl border border-[#1B4332]/15 bg-white p-5">
            <ul className="space-y-2.5 text-sm">
              {contactLines.map((line) => (
                <li key={line.label}>
                  <a
                    href={line.href}
                    {...(line.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex min-h-9 items-center gap-3 text-[#1B4332] transition-colors hover:text-[#2D6A4F]"
                  >
                    <span className="w-20 text-[#4A5C52]">{line.label}</span>
                    <span className="font-semibold underline decoration-[#1B4332]/30 underline-offset-4" dir="ltr">
                      {line.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form + details */}
        <div className="grid gap-10 border-t border-[#1B4332]/15 pt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
          <div>
            {submitted ? (
              <div className="max-w-xl space-y-4 rounded-2xl border border-[#1B4332]/15 bg-white p-7">
                <h2 className="type-title">
                  {isRtl ? 'تم استلام استفسارك.' : 'Your enquiry was received.'}
                </h2>
                <p className="copy">
                  {isRtl
                    ? 'سيتواصل معك منسق الرعاية الطبية قريباً.'
                    : 'A care coordinator will contact you shortly.'}
                </p>
                {refId && (
                  <p className="text-sm text-[#4A5C52]">
                    {isRtl ? 'الرقم المرجعي: ' : 'Reference: '}
                    <span className="select-all font-mono font-semibold text-[#1B4332]">{refId}</span>
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                      isRtl
                        ? `مرحباً، لقد أرسلت استفساراً طبياً بالرقم المرجعي: ${refId}`
                        : `Hello, I just submitted an enquiry with reference: ${refId}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary min-h-12 bg-[#1B4332] px-6 py-3 text-sm text-white"
                  >
                    {isRtl ? 'تابع عبر واتساب' : 'Continue on WhatsApp'}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setRefId('');
                    }}
                    className="min-h-12 cursor-pointer rounded-xl border border-[#1B4332]/25 px-5 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF7F2]"
                  >
                    {isRtl ? 'إرسال استفسار آخر' : 'Send another query'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
                <div className="flex flex-col gap-3 rounded-xl border border-[#1B4332]/15 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-relaxed text-[#3D4A43]">
                    {isRtl
                      ? 'تفضل عدم تعبئة النموذج؟ راسلنا مباشرة عبر واتساب.'
                      : 'Prefer not to fill a form? Message us directly on WhatsApp.'}
                  </p>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(isRtl ? 'مرحباً علاج في كيرلا، لدي استفسار طبي.' : 'Hello TreatInKerala, I have a treatment enquiry.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#1B4332]/25 bg-[#FAF7F2] px-4 py-2 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{isRtl ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                </div>

                <div className="space-y-2 border-b border-[#1B4332]/15 pb-4">
                  <h2 className="type-title">
                    {isRtl ? 'أرسل استفسارك.' : 'Send your enquiry.'}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#3D4A43]">
                    {isRtl
                      ? 'املأ البيانات التالية وسنرد عليك عبر وسيلة التواصل التي تختارها.'
                      : 'Fill in the details below and we will reply on the channel you choose.'}
                  </p>
                </div>

                {/* Treatment */}
                <div>
                  <label htmlFor="treatmentInterest" className={labelClass}>
                    {isRtl ? 'نوع العلاج (اختياري)' : 'Treatment (optional)'}
                  </label>
                  <div className="relative">
                    <select
                      id="treatmentInterest"
                      className={`${fieldClass} cursor-pointer appearance-none pe-11`}
                      {...register('treatmentInterest')}
                    >
                      <option value="">{isRtl ? 'اختر علاجاً' : 'Select a treatment'}</option>
                      {TREATMENT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={isRtl ? opt.labelAr : opt.labelEn}>
                          {isRtl ? opt.labelAr : opt.labelEn}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute end-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#1B4332]/70"
                    />
                  </div>
                </div>

                {/* Contact preference */}
                <fieldset className="space-y-2.5">
                  <legend className={labelClass}>
                    {isRtl ? 'كيف تفضل أن نتواصل معك؟ (اختر واحداً)' : 'How should we reply? (choose one)'}
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {([
                      { id: 'whatsapp' as const, label: 'WhatsApp', Icon: MessageCircle },
                      { id: 'call' as const, label: isRtl ? 'مكالمة هاتفية' : 'Phone call', Icon: Phone },
                      { id: 'email' as const, label: isRtl ? 'البريد الإلكتروني' : 'Email', Icon: Mail },
                    ]).map(({ id, label, Icon }) => {
                      const active = contactPref === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setContactPref(id)}
                          aria-pressed={active}
                          className={`flex min-h-[50px] cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                            active
                              ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-xs'
                              : 'border-[#1B4332]/20 bg-white text-[#1B4332] hover:border-[#1B4332]/50 hover:bg-[#FAF7F2]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#D4A96A]' : 'text-[#2D6A4F]'}`} aria-hidden="true" />
                            <span>{label}</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active ? 'border-[#D4A96A] bg-[#D4A96A] text-[#1B4332]' : 'border-[#1B4332]/35 bg-transparent'
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      {tForm('fullName')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      className={fieldClass}
                      placeholder={isRtl ? 'الاسم الكامل' : 'Full name'}
                      {...register('name')}
                    />
                    {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      {isRtl ? 'رقم الواتساب أو الهاتف' : 'WhatsApp / phone number'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      className={fieldClass}
                      placeholder="+966 50 123 4567"
                      {...register('phone')}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    {tForm('email')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    className={fieldClass}
                    placeholder="patient@example.com"
                    {...register('email')}
                  />
                  {errors.email && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    {isRtl ? 'تفاصيل الحالة' : 'Condition details'} <span className="text-red-500">*</span>
                  </label>
                  <p className="mb-2 text-[13px] text-[#4A5C52]">
                    {isRtl
                      ? 'اكتب ببساطة ما تحتاجه — لا يشترط استخدام مصطلحات طبية.'
                      : 'Write in simple words what you need — medical terms are not required.'}
                  </p>
                  <textarea
                    id="message"
                    rows={4}
                    className={`${fieldClass} min-h-[120px] resize-y leading-relaxed`}
                    placeholder={
                      isRtl
                        ? 'الأعراض، موعد السفر المقترح، أسئلة عن المستشفى أو السكن.'
                        : 'Symptoms, travel timeline, questions about hospital or stay.'
                    }
                    {...register('message')}
                  />
                  {errors.message && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.message.message}</p>}
                </div>

                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary min-h-[50px] w-full rounded-xl bg-[#1B4332] px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#2D6A4F] disabled:opacity-60 sm:w-auto"
                  >
                    {loading ? (isRtl ? 'جارٍ الإرسال…' : 'Sending…') : isRtl ? 'أرسل استفساري' : 'Send my enquiry'}
                  </button>
                  <p className="text-[13px] text-[#4A5C52]">
                    {isRtl
                      ? 'تُشارك بياناتك فقط مع المستشفيات الشريكة ومنسقي الرعاية المعنيين بطلبك.'
                      : 'Your details are shared only with selected partner hospitals and coordinators.'}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="space-y-5 text-sm lg:self-start">
            <div className="space-y-2 rounded-xl border border-[#1B4332]/15 bg-white p-5">
              <h2 className="eyebrow">{isRtl ? 'ماذا يحدث بعد ذلك' : 'What happens next'}</h2>
              <ol className="space-y-2.5 text-[14px] leading-relaxed text-[#3D4A43]">
                <li>{isRtl ? '١. نؤكد استلام استفسارك.' : '1. We confirm receipt of your enquiry.'}</li>
                <li>{isRtl ? '٢. نشارك حالتك مع طبيب مختص في مستشفى شريك.' : '2. We share your case with a specialist at a partner hospital.'}</li>
                <li>{isRtl ? '٣. تستلم خطة وتقدير تكلفة مكتوباً.' : '3. You receive a written hospital plan and estimate.'}</li>
              </ol>
            </div>

            <div className="space-y-4 rounded-xl border border-[#1B4332]/12 bg-[#F3EFE8] p-5">
              <div className="space-y-1.5">
                <h2 className="eyebrow">{isRtl ? 'مكتب كاليكوت' : 'Calicut desk'}</h2>
                <p className="leading-relaxed text-[#3D4A43]">
                  {isRtl
                    ? 'مجمع هايلايت للأعمال، بالقرب من تقاطع بيرباس، كاليكوت (كوزيكود)، كيرلا.'
                    : 'Hilite Business Park, Near Bypass Junction, Calicut (Kozhikode), Kerala.'}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-[#1B4332]/12 pt-4">
                <h2 className="eyebrow">{isRtl ? 'مكتب كوتاكال' : 'Kottakkal desk'}</h2>
                <p className="leading-relaxed text-[#3D4A43]">
                  {isRtl
                    ? 'كوتاكال، مالابورام، بالقرب من كوتاكال آريا فايديا شالا.'
                    : 'Kottakkal, Malappuram, near Kottakkal Arya Vaidya Sala.'}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-[#1B4332]/12 pt-4">
                <h2 className="eyebrow">{isRtl ? 'المطار' : 'Airport'}</h2>
                <p className="leading-relaxed text-[#3D4A43]">
                  {isRtl
                    ? 'مطار كاليكوت الدولي (CCJ)، ٢٥–٤٠ دقيقة إلى المستشفيات وكوتاكال.'
                    : 'Calicut International Airport (CCJ). 25–40 minutes to the hospitals and Kottakkal.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
