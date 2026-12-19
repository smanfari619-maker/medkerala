'use client';

import React, { useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { MessageCircle } from 'lucide-react';
import { RegionalHubData } from '@/lib/regionalHubs';
import { SITE_CONFIG } from '@/lib/config';
import ContactCta from '@/components/common/ContactCta';

interface Props {
  hub: RegionalHubData;
  allHubs: RegionalHubData[];
}

export default function HubDetailClient({ hub, allHubs }: Props) {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const hubName = isRtl ? hub.nameAr : hub.nameEn;
  const districtName = isRtl ? hub.districtAr : hub.districtEn;
  const tagline = isRtl ? hub.taglineAr : hub.taglineEn;
  const heroHeadline = isRtl ? hub.heroHeadlineAr : hub.heroHeadlineEn;
  const heroSub = isRtl ? hub.heroSubAr : hub.heroSubEn;
  const deskStatus = isRtl ? hub.localDesk.statusAr : hub.localDesk.statusEn;
  const deskFeatures = isRtl ? hub.localDesk.featuresAr : hub.localDesk.featuresEn;

  return (
    <div className={`min-h-screen bg-[#FAF7F2] text-[#1B4332] ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* ── Breadcrumb & Hub Switcher Bar ── */}
      <section className="bg-white border-b border-dotted border-[#1B4332]/25 page-top pb-6">
        <div className="container-site">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-text-muted mb-4">
            <Link href="/" className="hover:text-primary-green transition-colors">
              {isRtl ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/hospitals" className="hover:text-primary-green transition-colors">
              {isRtl ? 'المستشفيات الشريكة' : 'Hospitals'}
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-primary-green">{hubName}</span>
          </nav>

          {/* Hub switcher */}
          <div className="flex flex-col gap-3 border-b border-dotted border-[#1B4332]/25 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="eyebrow">
              {isRtl ? 'المراكز الإقليمية' : 'Regional hubs'}
            </span>

            <div className="flex flex-wrap items-center gap-5">
              {allHubs.map((h) => {
                const isActive = h.slug === hub.slug;
                const hName = isRtl ? h.nameAr : h.nameEn;
                return (
                  <Link
                    key={h.slug}
                    href={`/hospitals/${h.slug}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-sm transition-colors ${
                      isActive
                        ? 'font-semibold text-[#1B4332] underline underline-offset-[6px]'
                        : 'text-[#5D6B64] hover:text-[#1B4332]'
                    }`}
                  >
                    {hName}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-[#FAF7F2] section-y-sm border-b border-dotted border-[#1B4332]/25">
        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left / Main text */}
            <div className="lg:col-span-8 space-y-6">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#5D6B64]">
                <span>{districtName}</span>
                <span aria-hidden="true" className="text-[#1B4332]/25">·</span>
                <span>{hub.airport.code} ({isRtl ? hub.airport.nameAr : hub.airport.nameEn})</span>
                <span aria-hidden="true" className="text-[#1B4332]/25">·</span>
                <span>{isRtl ? 'طاقم دائم على الأرض' : 'Resident team on-site'}</span>
              </div>

              {/* Title & Tagline */}
              <div>
                <p className="eyebrow mb-2">
                  {tagline}
                </p>
                <h1 className="type-hero">
                  {heroHeadline}
                </h1>
              </div>

              {/* Description */}
              <p className="text-base md:text-lg text-[#3D5245] leading-relaxed max-w-3xl font-normal">
                {heroSub}
              </p>

              {/* CTA Group */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                    isRtl
                      ? `مرحباً فريق علاج في كيرلا، أود استشارة منسقكم الطبي المقيم في ${hubName} ومعرفة خيارات العلاج المتاحة.`
                      : `Hello TreatInKerala team, I would like to consult your resident medical coordinator in ${hub.nameEn} regarding treatment options.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold px-6 py-3.5 rounded-2xl text-sm  transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isRtl ? `تواصل مع منسق ${hubName} عبر واتساب` : `Consult ${hub.nameEn} Desk on WhatsApp`}</span>
                </a>

                <Link
                  href="/get-estimate"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
                >
                  {isRtl ? 'اطلب تقديراً طبياً' : 'Request an estimate'}
                </Link>
              </div>
            </div>

            {/* On-ground desk */}
            <div className="lg:col-span-4 space-y-4">
              <h2 className="type-h3">
                {isRtl ? 'مكتب التنسيق الميداني' : 'TreatInKerala on-ground desk'}
              </h2>
              <p className="text-sm text-[#5D6B64]">{districtName}</p>

              <p className="text-sm leading-relaxed text-[#3D4A43]">{deskStatus}</p>

              <ul className="divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25 text-sm leading-relaxed text-[#2D4537]">
                {deskFeatures.map((feat, idx) => (
                  <li key={idx} className="py-3">
                    {feat}
                  </li>
                ))}
              </ul>

              <p className="text-xs font-semibold text-[#2D6A4F]">
                {isRtl ? 'تسعير تنسيق واضح · فوترة مباشرة للمستشفى' : 'Upfront concierge fees · Direct hospital billing'}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── Airport & GCC Connectivity ── */}
      <section className="section-y-sm border-b border-dotted border-[#1B4332]/25 bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="max-w-xl space-y-4">
            <span className="eyebrow block">{isRtl ? 'المطار' : 'Airport'}</span>
            <h2 className="type-h3">
              {isRtl ? hub.airport.nameAr : hub.airport.nameEn} ({hub.airport.code})
            </h2>
            <p className="copy">
              {isRtl ? hub.airport.directFlightsAr : hub.airport.directFlightsEn}
            </p>
            <p className="text-sm font-semibold text-[#1B4332]">
              {isRtl ? hub.airport.driveTimeAr : hub.airport.driveTimeEn}
            </p>
          </div>

          <ol className="divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25 text-sm leading-relaxed text-[#3D4A43]">
            <li className="py-3">
              {isRtl ? 'استقبال عند البوابة ومساعدة بالكراسي المتحركة والأمتعة.' : 'Gate-side greeting, wheelchair assistance and luggage handling.'}
            </li>
            <li className="py-3">
              {isRtl ? 'المساعدة في شريحة اتصال هندية عند الوصول.' : 'Assistance arranging a local Indian SIM card on arrival.'}
            </li>
            <li className="py-3">
              {isRtl ? 'نقل مباشر إلى المستشفى أو السكن.' : 'Direct transfer to your hospital room or accommodation.'}
            </li>
          </ol>
        </div>
      </section>

      {/* ── Key Regional Advantages ── */}
      <section className="section-y-sm border-b border-dotted border-[#1B4332]/25">
        <div className="container-site">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">{isRtl ? 'لماذا هذا المركز؟' : 'Why this hub'}</span>
            <h2 className="type-title">
              {isRtl ? `المزايا العلاجية في ${hubName}.` : `Healthcare in ${hub.nameEn}.`}
            </h2>
          </div>

          <ul className="mt-8 grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 md:grid-cols-2 lg:grid-cols-4">
            {hub.keyAdvantages.map((adv, idx) => (
              <li key={idx} className="flex">
                <div className="flex flex-1 flex-col gap-2 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6">
                  <span className="font-display text-sm tabular-nums text-[#8C6D37]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="type-h4">{isRtl ? adv.titleAr : adv.titleEn}</h3>
                  <p className="text-sm leading-relaxed text-[#4A5C52]">
                    {isRtl ? adv.descAr : adv.descEn}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Partner Hospitals in this City ── */}
      <section className="section-y-sm border-b border-dotted border-[#1B4332]/25 bg-white">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-3">
              <span className="eyebrow block">
                {isRtl ? 'المستشفيات الشريكة' : 'Partner hospitals'}
              </span>
              <h2 className="type-title">
                {isRtl ? `المستشفيات في ${hubName}.` : `Hospitals in ${hub.nameEn}.`}
              </h2>
            </div>
            <Link
              href="/hospitals"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
            >
              {isRtl ? 'كل المستشفيات' : 'All hospitals'}
            </Link>
          </div>

          <ul className="mt-8 grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 md:grid-cols-2">
            {hub.hospitals.map((hospital, idx) => {
              const hName = isRtl ? hospital.nameAr : hospital.nameEn;
              const hType = isRtl ? hospital.typeAr : hospital.typeEn;
              const hOverview = isRtl ? hospital.overviewAr : hospital.overviewEn;
              const hSpecs = isRtl ? hospital.specialitiesAr : hospital.specialitiesEn;

              return (
                <li key={idx} className="flex">
                  <div className="flex flex-1 flex-col gap-4 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6">
                    <div className="space-y-1.5">
                      <span className="eyebrow block">
                        {hType}
                        <span aria-hidden="true" className="mx-1.5 text-[#1B4332]/25">·</span>
                        {hospital.accreditation}
                      </span>
                      <h3 className="type-h4">{hName}</h3>
                      <p className="text-sm leading-relaxed text-[#4A5C52]">{hOverview}</p>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-[#5D6B64]">
                      {hSpecs.map((spec, sIdx) => (
                        <span key={sIdx}>{spec}</span>
                      ))}
                    </div>

                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                        isRtl
                          ? `مرحباً، أود الاستفسار عن العلاج في ${hName} (${hubName}).`
                          : `Hello, I would like to inquire about treatment at ${hospital.nameEn} (${hub.nameEn}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
                    >
                      {isRtl ? 'اسأل عن هذا المستشفى' : 'Ask about this hospital'}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Top Specialities & Indicative Costs ── */}
      <section className="section-y-sm border-b border-dotted border-[#1B4332]/25">
        <div className="container-site">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">{isRtl ? 'أسعار تقريبية' : 'Indicative costs'}</span>
            <h2 className="type-title">
              {isRtl ? `أبرز العلاجات في ${hubName}.` : `Key procedures in ${hub.nameEn}.`}
            </h2>
            <p className="copy">
              {isRtl
                ? 'أسعار شاملة من المستشفى؛ لا رسوم تنسيق علينا.'
                : 'Inclusive hospital costs. TreatInKerala charges no coordination fee.'}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 md:grid-cols-2 lg:grid-cols-4">
            {hub.topSpecialities.map((item, idx) => (
              <li key={idx} className="flex">
                <div className="flex flex-1 flex-col justify-between gap-5 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6">
                  <div className="space-y-1.5">
                    <h3 className="type-h4">{isRtl ? item.nameAr : item.nameEn}</h3>
                    <p dir="ltr" className="font-display text-base font-medium text-[#1B4332] tabular-nums">
                      {isRtl ? item.costAr : item.costEn}
                    </p>
                    <p className="text-sm leading-relaxed text-[#4A5C52]">
                      {isRtl ? item.descAr : item.descEn}
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                      isRtl
                        ? `مرحباً، أود الحصول على تسعيرة لعلاج ${item.nameAr} في ${hubName}.`
                        : `Hello, I would like a quote for ${item.nameEn} in ${hub.nameEn}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
                  >
                    {isRtl ? 'اطلب تسعيرة' : 'Get a quote'}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Accommodations ── */}
      <section className="section-y-sm border-b border-dotted border-[#1B4332]/25 bg-white">
        <div className="container-site">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">{isRtl ? 'الإقامة' : 'Accommodation'}</span>
            <h2 className="type-title">
              {isRtl ? `السكن في ${hubName}.` : `Stays in ${hub.nameEn}.`}
            </h2>
            <p className="copy">
              {isRtl
                ? 'شقق وفلل مجهزة للمرضى والمرافقين.'
                : 'Apartments and villas for patients and companions.'}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 md:grid-cols-3">
            {hub.accommodations.map((acc, idx) => (
              <li key={idx} className="flex">
                <div className="flex flex-1 flex-col gap-2 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6">
                  <h3 className="type-h4">{isRtl ? acc.titleAr : acc.titleEn}</h3>
                  <p className="text-sm leading-relaxed text-[#4A5C52]">
                    {isRtl ? acc.descAr : acc.descEn}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Localized FAQ ── */}
      <section className="section-y-sm border-b border-dotted border-[#1B4332]/25">
        <div className="container-site">
          <div className="max-w-3xl">
            <div className="max-w-2xl space-y-3">
              <span className="eyebrow">{isRtl ? 'الأسئلة الشائعة' : 'FAQ'}</span>
              <h2 className="type-title">
                {isRtl ? `أسئلة عن العلاج في ${hubName}.` : `Questions about ${hub.nameEn}.`}
              </h2>
            </div>

            <div className="mt-8 divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25">
              {hub.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-start focus:outline-hidden"
                    >
                      <span className="type-h4">{isRtl ? faq.qAr : faq.qEn}</span>
                      <span
                        aria-hidden="true"
                        className={`relative mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                      >
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#1B4332]" />
                        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#1B4332]" />
                      </span>
                    </button>

                    {isOpen && (
                      <p className="max-w-2xl pb-6 pe-8 text-sm leading-relaxed text-[#4A5C52] sm:text-base">
                        {isRtl ? faq.aAr : faq.aEn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="section-y bg-[#1B4332] text-white">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <h2 className="type-title text-white">
              {isRtl ? `ابدأ علاجك في ${hubName}.` : `Start treatment in ${hub.nameEn}.`}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/70">
              {isRtl
                ? 'أرسل تقاريرك لنرسل لك تقديراً من المستشفى وخطاب التأشيرة خلال ٢٤ ساعة.'
                : 'Send your reports and we will return a hospital estimate and visa letter within 24 hours.'}
            </p>
            <ContactCta
              locale={locale}
              tone="dark"
              topic="Hub: Talk to a Coordinator"
              waMessage={isRtl
                ? 'مرحباً، أود الاستفسار عن العلاج في هذا المركز في كيرلا.'
                : 'Hello, I would like to inquire about treatment in this Kerala hub.'}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
