'use client';

import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { SITE_CONFIG } from '@/lib/config';
import { submitEnquiry } from '@/app/actions/enquiry';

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
  'w-full rounded-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent px-0 py-2.5 text-base text-[#1B4332] placeholder-[#5D6B64]/70 focus:border-[#1B4332] focus:outline-none focus:ring-0';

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
              {isRtl ? 'تحدث مع فريقنا الطبي.' : 'Talk to our medical team.'}
            </h1>
            <p className="copy max-w-xl">
              {isRtl
                ? 'منسقون في كوزيكود وكوتاكال. مراجعة مجانية للتقارير، وترجمة عربية، وترتيبات علاج وإقامة.'
                : 'Coordinators in Kozhikode and Kottakkal. Free report review, Arabic translation, and full treatment and travel arrangements.'}
            </p>
          </div>

          <ul className="space-y-2 text-sm">
            {contactLines.map((line) => (
              <li key={line.label}>
                <a
                  href={line.href}
                  {...(line.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex min-h-8 items-center gap-3 text-[#1B4332] transition-colors hover:text-[#2D6A4F]"
                >
                  <span className="w-16 text-[#5D6B64]">{line.label}</span>
                  <span className="font-semibold underline decoration-[#1B4332]/25 underline-offset-4" dir="ltr">
                    {line.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Form + details */}
        <div className="grid gap-12 border-t border-dotted border-[#1B4332]/25 pt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-20">
          <div>
            {submitted ? (
              <div className="max-w-xl space-y-4">
                <h2 className="type-title">
                  {isRtl ? 'تم استلام استفسارك.' : 'Your enquiry was received.'}
                </h2>
                <p className="copy">
                  {isRtl
                    ? 'سيتواصل معك منسق الرعاية الطبية قريباً.'
                    : 'A care coordinator will contact you shortly.'}
                </p>
                {refId && (
                  <p className="text-sm text-[#5D6B64]">
                    {isRtl ? 'الرقم المرجعي: ' : 'Reference: '}
                    <span className="select-all font-mono font-semibold text-[#1B4332]">{refId}</span>
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                      isRtl
                        ? `مرحباً، لقد أرسلت استفساراً طبياً بالرقم المرجعي: ${refId}`
                        : `Hello, I just submitted an enquiry with reference: ${refId}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary min-h-11 bg-[#1B4332] px-5 py-2.5 text-sm text-white"
                  >
                    {isRtl ? 'تابع عبر واتساب' : 'Continue on WhatsApp'}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setRefId('');
                    }}
                    className="cursor-pointer text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/25 underline-offset-4"
                  >
                    {isRtl ? 'إرسال استفسار آخر' : 'Send another query'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-7" dir={isRtl ? 'rtl' : 'ltr'}>
                <div className="space-y-3">
                  <h2 className="type-title">
                    {isRtl ? 'أرسل استفسارك الطبي.' : 'Send your medical query.'}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4A5C52]">
                    {isRtl
                      ? 'شاركنا تفاصيل حالتك وسنرد عبر وسيلة التواصل التي تفضلها.'
                      : 'Share your details and we will reply on the channel you prefer.'}
                  </p>
                </div>

                {/* Treatment */}
                <div>
                  <label htmlFor="treatmentInterest" className="eyebrow block">
                    {isRtl ? 'نوع العلاج' : 'Treatment'}
                  </label>
                  <select id="treatmentInterest" className={`${fieldClass} cursor-pointer`} {...register('treatmentInterest')}>
                    <option value="">{isRtl ? 'اختر علاجاً' : 'Select a treatment'}</option>
                    {TREATMENT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={isRtl ? opt.labelAr : opt.labelEn}>
                        {isRtl ? opt.labelAr : opt.labelEn}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Contact preference */}
                <fieldset className="space-y-2">
                  <legend className="eyebrow">{isRtl ? 'طريقة التواصل' : 'How should we reply?'}</legend>
                  <div className="flex gap-6">
                    {([
                      { id: 'whatsapp' as const, label: 'WhatsApp' },
                      { id: 'call' as const, label: isRtl ? 'الهاتف' : 'Phone' },
                      { id: 'email' as const, label: isRtl ? 'البريد' : 'Email' },
                    ]).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setContactPref(opt.id)}
                        aria-pressed={contactPref === opt.id}
                        className={`cursor-pointer text-sm font-semibold transition-colors ${
                          contactPref === opt.id
                            ? 'text-[#1B4332] underline decoration-[#1B4332] underline-offset-4'
                            : 'text-[#5D6B64] hover:text-[#1B4332]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="eyebrow block">
                      {tForm('fullName')} *
                    </label>
                    <input
                      id="name"
                      type="text"
                      className={fieldClass}
                      placeholder={isRtl ? 'الاسم الكامل' : 'Full name'}
                      {...register('name')}
                    />
                    {errors.name && <p className="mt-1 text-xs font-semibold text-red-600">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="eyebrow block">
                      {isRtl ? 'رقم الواتساب' : 'WhatsApp number'} *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      className={fieldClass}
                      placeholder="+966 50 123 4567"
                      {...register('phone')}
                    />
                    {errors.phone && <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="eyebrow block">
                    {tForm('email')} *
                  </label>
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    className={fieldClass}
                    placeholder="patient@example.com"
                    {...register('email')}
                  />
                  {errors.email && <p className="mt-1 text-xs font-semibold text-red-600">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow block">
                    {isRtl ? 'تفاصيل الحالة' : 'Condition details'} *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={`${fieldClass} min-h-[110px] resize-y leading-relaxed`}
                    placeholder={
                      isRtl
                        ? 'الأعراض، موعد السفر المقترح، أسئلة عن المستشفى أو السكن.'
                        : 'Symptoms, travel timeline, questions about hospital or stay.'
                    }
                    {...register('message')}
                  />
                  {errors.message && <p className="mt-1 text-xs font-semibold text-red-600">{errors.message.message}</p>}
                </div>

                <div className="space-y-4 pt-1">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary min-h-12 w-full bg-[#1B4332] px-6 py-3.5 text-base text-white disabled:opacity-60 sm:w-auto"
                  >
                    {loading ? (isRtl ? 'جارٍ الإرسال…' : 'Sending…') : isRtl ? 'أرسل استفساري' : 'Send my query'}
                  </button>
                  <p className="text-xs text-[#5D6B64]">
                    {isRtl
                      ? 'بياناتك لا تُشارك إلا مع الأطباء والاستشاريين المرخصين.'
                      : 'Your details are shared only with licensed coordinators and doctors.'}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="space-y-8 text-sm">
            <div className="space-y-2">
              <h2 className="eyebrow">{isRtl ? 'مكتب كاليكوت' : 'Calicut desk'}</h2>
              <p className="leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'مجمع هايلايت للأعمال، بالقرب من تقاطع بيرباس، كاليكوت (كوزيكود)، كيرلا.'
                  : 'Hilite Business Park, Near Bypass Junction, Calicut (Kozhikode), Kerala.'}
              </p>
            </div>

            <div className="space-y-2 border-t border-dotted border-[#1B4332]/25 pt-6">
              <h2 className="eyebrow">{isRtl ? 'مكتب كوتاكال' : 'Kottakkal desk'}</h2>
              <p className="leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'كوتاكال، مالابورام، بالقرب من كوتاكال آريا فايديا شالا.'
                  : 'Kottakkal, Malappuram, near Kottakkal Arya Vaidya Sala.'}
              </p>
            </div>

            <div className="space-y-2 border-t border-dotted border-[#1B4332]/25 pt-6">
              <h2 className="eyebrow">{isRtl ? 'المطار' : 'Airport'}</h2>
              <p className="leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'مطار كاليكوت الدولي (CCJ)، ٢٥–٤٠ دقيقة إلى المستشفيات وكوتاكال.'
                  : 'Calicut International Airport (CCJ). 25–40 minutes to the hospitals and Kottakkal.'}
              </p>
            </div>

            <div className="space-y-2 border-t border-dotted border-[#1B4332]/25 pt-6">
              <h2 className="eyebrow">{isRtl ? 'ماذا يحدث بعد ذلك' : 'What happens next'}</h2>
              <ol className="space-y-2 text-[#4A5C52]">
                <li>{isRtl ? '١. نؤكد استلام تقاريرك.' : '1. We confirm receipt of your reports.'}</li>
                <li>{isRtl ? '٢. يراجع طبيب مختص حالتك.' : '2. A senior doctor reviews your case.'}</li>
                <li>{isRtl ? '٣. تستلم خطة وتقدير تكلفة خلال ٢٤ ساعة.' : '3. You receive a plan and cost estimate within 24 hours.'}</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
