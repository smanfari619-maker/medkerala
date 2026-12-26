import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { COUNTRY_PAGES_DATA } from '@/lib/countryPages';
import { SITE_CONFIG } from '@/lib/config';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFAQSchema, getMedicalWebPageSchema } from '@/lib/schemas';
import { Plane, FileCheck2, ShieldCheck, HeartHandshake, MessageCircle, ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import ContactCta from '@/components/common/ContactCta';

interface Props {
  params: Promise<{ locale: string; country: string }>;
}

export function generateStaticParams() {
  const countries = Object.keys(COUNTRY_PAGES_DATA);
  const locales = ['en', 'ar'];

  const paramsList: { locale: string; country: string }[] = [];
  locales.forEach((locale) => {
    countries.forEach((country) => {
      paramsList.push({ locale, country });
    });
  });
  return paramsList;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, country } = await params;
  const countryData = COUNTRY_PAGES_DATA[country];

  if (!countryData) {
    return { title: 'Country Not Found' };
  }

  const isAr = locale === 'ar';
  const title = isAr
    ? `العلاج في كيرلا للمرضى من ${countryData.nameAr}`
    : `Patients from ${countryData.nameEn}: Treatment in Kerala | TreatInKerala`;

  const description = isAr
    ? `دليل شامل للمرضى القادمين من ${countryData.nameAr} للعلاج في كيرلا: رحلات الطيران المباشرة، التأشيرة الطبية، أفضل المستشفيات المعتمدة، وتوفير حتى ${countryData.avgSavings}.`
    : `Complete healthcare guide for patients from ${countryData.nameEn} traveling to Kerala: direct flights, medical visa guide, accredited hospitals, and up to ${countryData.avgSavings} savings.`;

  return buildPageMetadata({
    locale,
    path: `/patients/${country}`,
    title,
    description,
  });
}

export default async function CountryPatientPage({ params }: Props) {
  const { locale, country } = await params;
  setRequestLocale(locale);
  const countryData = COUNTRY_PAGES_DATA[country];

  if (!countryData) {
    notFound();
  }

  const isRtl = locale === 'ar';

  const waPreFilled = isRtl
    ? `مرحباً علاج في كيرلا، أنا قادم من ${countryData.nameAr}. أود استشارة منسق طبي حول خيارات العلاج والمستشفيات في كيرلا.`
    : `Hello TreatInKerala, I am inquiring from ${countryData.nameEn}. I would like to consult with a coordinator regarding treatment options and hospitals in Kerala.`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? countryData.nameAr : countryData.nameEn, url: `https://www.treatinkerala.com/${locale}/patients/${country}` },
  ]);

  const faqSchema = getFAQSchema(
    countryData.faqs.map((faq) => ({
      q: isRtl ? faq.qAr : faq.qEn,
      a: isRtl ? faq.aAr : faq.aEn,
    }))
  );

  const webPageSchema = getMedicalWebPageSchema(locale, {
    title: isRtl ? countryData.heroHeadlineAr : countryData.heroHeadlineEn,
    description: isRtl ? countryData.heroSubAr : countryData.heroSubEn,
    slug: `patients/${country}`,
    speakableSelectors: ['h1', 'p'],
  });

  return (
    <div className="min-h-screen bg-[#FAF7F2] page-top pb-16 lg:pb-24 border-b border-dotted border-[#1B4332]/25" dir={isRtl ? 'rtl' : 'ltr'}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <div className="container-site space-y-16 lg:space-y-24">

        {/* ─── 1. HERO SECTION ─────────────────────────────────────────────── */}
        <section className="relative">
          {/* Subtle decorative background circles */}

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left / Primary Text Column (8 cols) */}
            <div className="lg:col-span-8 space-y-6 text-start">
              <p className="eyebrow block">
                {(isRtl ? countryData.nameAr : countryData.nameEn)} · {(isRtl ? countryData.nationalityAr : countryData.nationalityEn)} · {countryData.patientsServedStat} {isRtl ? 'مريض' : 'patients'}
              </p>

              {/* Main Headline */}
              <h1 className="type-hero">
                {isRtl ? countryData.heroHeadlineAr : countryData.heroHeadlineEn}
              </h1>

              {/* Subtitle */}
              <p className="text-text-muted text-base sm:text-lg leading-relaxed font-sans font-light max-w-2xl">
                {isRtl ? countryData.heroSubAr : countryData.heroSubEn}
              </p>

              {/* Quick Key Metrics Pill Row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-[#FAF7F2] border border-[#1B4332]/8 rounded-2xl p-4 text-start">
                  <span className="text-2xl sm:text-3xl font-bold text-[#1B4332] font-display block">
                    {countryData.avgSavings}
                  </span>
                  <span className="text-xs text-text-muted font-sans font-light block mt-0.5">
                    {isRtl ? 'متوسط التوفير الطبي' : 'Avg. Treatment Savings'}
                  </span>
                </div>

                <div className="bg-[#FAF7F2] border border-[#1B4332]/8 rounded-2xl p-4 text-start">
                  <span className="text-2xl sm:text-3xl font-bold text-[#2D6A4F] font-display block">
                    JCI / NABH
                  </span>
                  <span className="text-xs text-text-muted font-sans font-light block mt-0.5">
                    {isRtl ? 'مستشفيات معتمدة دولياً' : 'Accredited Hospitals'}
                  </span>
                </div>

                <div className="bg-[#FAF7F2] border border-[#1B4332]/8 rounded-2xl p-4 text-start col-span-2 sm:col-span-1">
                  <span className="text-2xl sm:text-3xl font-bold text-[#D4A96A] font-display block">
                    {isRtl ? 'مباشر' : 'Direct'}
                  </span>
                  <span className="text-xs text-text-muted font-sans font-light block mt-0.5">
                    {isRtl ? 'فوترة مباشرة للمستشفى' : 'Direct Hospital Billing'}
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-3">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(waPreFilled)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold px-8 py-4 rounded-lg text-sm  transition-all font-sans cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{isRtl ? 'استشارة فورية عبر واتساب' : 'Chat with Coordinator'}</span>
                </a>

                <Link
                  href="/get-estimate"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold px-8 py-4 rounded-lg text-sm  transition-all font-sans"
                >
                  <span>{isRtl ? 'طلب خطة علاجية وعرض سعر' : 'Request Treatment Plan'}</span>
                  <ArrowRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            </div>

            {/* Right Flight & Visa Highlights Box (4 cols) */}
            <div className="lg:col-span-4 bg-[#F5F8F4] border border-[#2D6A4F]/20 rounded-2xl p-6 sm:p-8 space-y-6 text-start ">
              <div className="eyebrow eyebrow-light">
                <Plane className="h-4 w-4 text-[#D4A96A]" />
                <span>{isRtl ? 'تفاصيل السفر والرحلات' : 'Direct Flight Route'}</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-bold text-[#1B4332] block mb-1">
                    {isRtl ? 'المسار المباشر:' : 'Route:'}
                  </span>
                  <p className="text-text-muted leading-relaxed font-light">
                    {isRtl ? countryData.flightInfo.directRoutesAr : countryData.flightInfo.directRoutesEn}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-[#1B4332] block mb-1">
                    {isRtl ? 'مدة الرحلة:' : 'Flight Duration:'}
                  </span>
                  <p className="text-text-muted leading-relaxed font-light">
                    {isRtl ? countryData.flightInfo.flightDurationAr : countryData.flightInfo.flightDurationEn}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-[#1B4332] block mb-1">
                    {isRtl ? 'خطوط الطيران الشائعة:' : 'Operating Airlines:'}
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {(isRtl ? countryData.flightInfo.airlinesAr : countryData.flightInfo.airlinesEn).map((airline, idx) => (
                      <span key={idx} className="bg-white border border-[#1B4332]/8 text-[#1B4332] px-2 py-0.5 rounded text-[11px] font-medium">
                        {airline}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2D6A4F]/15 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B4332]">
                  <FileCheck2 className="h-4 w-4 text-[#2D6A4F]" />
                  <span>{isRtl ? 'التأشيرة الطبية الهندية:' : 'Medical Visa Support:'}</span>
                </div>
                <p className="text-xs text-text-muted font-light leading-relaxed">
                  {isRtl ? countryData.visaGuide.processAr : countryData.visaGuide.processEn}
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ─── 2. WHY KERALA FOR THIS COUNTRY ──────────────────────────────── */}
        <section className="space-y-10">
          <div className="text-start max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4A96A]" />
              <span className="eyebrow eyebrow-light">
                {isRtl ? `لماذا كيرلا لمرضى ${countryData.nameAr}؟` : `Why Kerala for ${countryData.nameEn} Patients?`}
              </span>
            </div>
            <h2 className="type-title">
              {isRtl
                ? `مزايا استثنائية مصممة لراحة المرضى من ${countryData.nameAr}`
                : `Tailored Medical Advantages for Patients from ${countryData.nameEn}`}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {countryData.keyAdvantages.map((adv, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#1B4332]/8 rounded-2xl p-8 space-y-4 hover:border-[#2D6A4F]/35 transition-all text-start group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] text-[#1B4332] border border-[#1B4332]/8 flex items-center justify-center font-bold text-base font-display group-hover:bg-[#1B4332] group-hover:text-white transition-all shadow-2xs">
                  0{idx + 1}
                </div>
                <h3 className="type-h4">
                  {isRtl ? adv.titleAr : adv.titleEn}
                </h3>
                <p className="text-sm text-text-muted font-light leading-relaxed font-sans">
                  {isRtl ? adv.descAr : adv.descEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 3. TOP POPULAR TREATMENTS ──────────────────────────────────── */}
        <section className="space-y-10">
          <div className="text-start max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4A96A]" />
              <span className="eyebrow eyebrow-light">
                {isRtl ? 'أبرز العلاجات المطلوبة' : 'Most Requested Procedures'}
              </span>
            </div>
            <h2 className="type-title">
              {isRtl
                ? `التخصصات الأكثر طلباً من قبل المرضى القادمين من ${countryData.nameAr}`
                : `High-Demand Treatments by ${countryData.nameEn} Patients`}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {countryData.popularTreatments.map((tr, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#1B4332]/8 rounded-2xl p-8 flex flex-col justify-between space-y-6  hover:border-[#2D6A4F]/30 transition-all text-start"
              >
                <div className="space-y-4">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[#D4A96A] border border-[#1B4332]/8">
                    {tr.slug.toUpperCase()}
                  </span>

                  <h3 className="type-h4">
                    {isRtl ? tr.nameAr : tr.nameEn}
                  </h3>

                  <p className="text-xs text-text-muted font-light leading-relaxed">
                    {isRtl ? tr.whyRelevantAr : tr.whyRelevantEn}
                  </p>

                  <div className="pt-3 border-t border-dotted border-[#1B4332]/25 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-text-muted">
                      <span>{isRtl ? 'مدة الإقامة المتوقعة:' : 'Expected Stay:'}</span>
                      <span className="font-bold text-[#1B4332]">{isRtl ? tr.typicalDurationAr : tr.typicalDurationEn}</span>
                    </div>

                    <div className="flex items-center justify-between text-text-muted">
                      <span>{isRtl ? 'المدى التقديري للتكلفة:' : 'Estimated Range:'}</span>
                      <span className="font-bold text-[#2D6A4F]">{isRtl ? tr.estimatedCostAr : tr.estimatedCostEn}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/get-estimate"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#FAF7F2] hover:bg-[#1B4332] text-[#1B4332] hover:text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all border border-[#1B4332]/8"
                  >
                    <span>{isRtl ? 'طلب تسعيرة دقيقة للحالة' : 'Request Case Quote'}</span>
                    <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 4. FAMILY & COMPANION CARE ──────────────────────────────────── */}
        <section className="bg-white rounded-2xl p-8 sm:p-12 border border-[#1B4332]/8 ">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="eyebrow eyebrow-light">
                <HeartHandshake className="h-4 w-4" />
                <span>{isRtl ? 'رعاية العائلات والمرافقين' : 'Family & Companion Logistics'}</span>
              </div>

              <h3 className="type-h3">
                {isRtl ? countryData.familySupport.titleAr : countryData.familySupport.titleEn}
              </h3>

              <div className="space-y-3 pt-2">
                {(isRtl ? countryData.familySupport.pointsAr : countryData.familySupport.pointsEn).map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#4A5C52] font-light leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#1B4332]/8 rounded-2xl p-6 sm:p-8 space-y-4 text-start">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#2D6A4F]" />
                <span className="text-sm font-bold text-[#1B4332]">{isRtl ? 'مترجم ومنسق مخصص' : 'Dedicated Personal Liaison'}</span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed font-light">
                {isRtl
                  ? 'منسقنا الطبي المرافق يتحدث العربية بطلاقة ويساعدك في كافة إجراءات المستشفى والمواعيد والتسوق وصرف العملة وحجز الشقق الفندقية.'
                  : 'Your personal medical coordinator speaks fluent Arabic and English, managing every aspect of hospital appointments, translation, and companion needs.'}
              </p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(waPreFilled)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isRtl ? 'تحدث مع المنسق الآن' : 'Speak with Coordinator'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 6. VISA & FREQUENTLY ASKED QUESTIONS ────────────────────────── */}
        <section className="space-y-8 text-start max-w-4xl mx-auto">
          <div className="text-center space-y-3">
            <h2 className="type-title">
              {isRtl ? 'الأسئلة الشائعة حول السفر والعلاج' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-sm text-text-muted">
              {isRtl
                ? `كل ما يهمك معرفته حول السفر الطبي من ${countryData.nameAr} إلى كيرلا`
                : `Key answers for patients preparing to travel from ${countryData.nameEn} to Kerala`}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1B4332]/8  divide-y divide-dotted divide-[#1B4332]/25">
            {countryData.faqs.map((faq, i) => (
              <details key={i} className="group py-4 first:pt-0 last:pb-0 cursor-pointer">
                <summary className="flex items-center justify-between gap-4 font-bold text-[#1B4332] text-sm sm:text-base focus:outline-hidden">
                  <span>{isRtl ? faq.qAr : faq.qEn}</span>
                  <ChevronDown className="h-4 w-4 text-[#D4A96A] transition-transform group-open:-rotate-180 shrink-0" />
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-text-muted font-light leading-relaxed">
                  {isRtl ? faq.aAr : faq.aEn}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ─── 7. FINAL CTA ─────────────────────────────────────────────── */}
        <section className="bg-[#1B4332] text-white rounded-2xl p-6 sm:p-10">
          <div className="max-w-2xl space-y-4">
            <h2 className="type-title text-white">
              {isRtl
                ? `ابدأ رحلتك العلاجية من ${countryData.nameAr}.`
                : `Plan your treatment from ${countryData.nameEn}.`}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              {isRtl
                ? 'شارك تقاريرك لنرسل لك تقديراً من المستشفى وخطاب التأشيرة خلال ٢٤ ساعة.'
                : 'Send your records and we will return hospital estimates and a visa letter within 24 hours.'}
            </p>
            <ContactCta
              locale={locale}
              tone="dark"
              topic="Country: Talk to a Coordinator"
              waMessage={isRtl
                ? 'مرحباً، أود تخطيط العلاج في كيرلا.'
                : 'Hello, I would like to plan treatment in Kerala.'}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
