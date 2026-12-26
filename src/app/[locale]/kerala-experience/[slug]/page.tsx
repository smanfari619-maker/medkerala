import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  MapPin,
  Clock,
  Accessibility,
  Car,
  Utensils,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { Link } from '@/i18n/routing';
import PremiumImage from '@/components/ui/PremiumImage';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFAQSchema, getTouristTripSchema } from '@/lib/schemas';
import { SITE_CONFIG } from '@/lib/config';
import { KERALA_TOURS, getAllTourSlugs, getTourBySlug } from '@/lib/tours';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllTourSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return {};

  const isAr = locale === 'ar';
  const title = isAr
    ? `${tour.titleAr} (${tour.durationAr}) | علاج في كيرلا`
    : `${tour.titleEn} (${tour.durationEn}) | TreatInKerala`;
  const description = isAr ? tour.summaryAr : tour.summaryEn;

  return buildPageMetadata({
    locale,
    path: `/kerala-experience/${slug}`,
    title,
    description,
    images: [
      {
        url: `https://www.treatinkerala.com${tour.image}`,
        width: 1024,
        height: 768,
        alt: isAr ? tour.titleAr : tour.titleEn,
      },
    ],
  });
}

export default async function TourDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const isRtl = locale === 'ar';
  const title = isRtl ? tour.titleAr : tour.titleEn;
  const location = isRtl ? tour.locationAr : tour.locationEn;
  const duration = isRtl ? tour.durationAr : tour.durationEn;
  const description = isRtl ? tour.descriptionAr : tour.descriptionEn;
  const included = isRtl ? tour.includedAr : tour.includedEn;
  const excluded = isRtl ? tour.excludedAr : tour.excludedEn;

  const waMessage = isRtl
    ? `مرحباً علاج في كيرلا، أود عرضاً مكتوباً مخصصاً لجولة: "${tour.titleAr}" (${tour.durationAr}).`
    : `Hello TreatInKerala, I would like a custom written proposal for the "${tour.titleEn}" (${tour.durationEn}) tour.`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'جولات كيرلا' : 'Kerala Tours', url: `https://www.treatinkerala.com/${locale}/kerala-experience` },
    { name: title, url: `https://www.treatinkerala.com/${locale}/kerala-experience/${slug}` },
  ]);

  const tripSchema = getTouristTripSchema(locale, tour);
  const faqSchema = getFAQSchema(
    tour.faqs.map((f) => ({
      q: isRtl ? f.qAr : f.qEn,
      a: isRtl ? f.aAr : f.aEn,
    }))
  );

  const otherTours = KERALA_TOURS.filter((t) => t.slug !== slug).slice(0, 3);

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container-site space-y-12">
        {/* Back / Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs text-[#5D6B64]">
          <Link href="/" className="hover:text-[#1B4332]">
            {isRtl ? 'الرئيسية' : 'Home'}
          </Link>
          <span>/</span>
          <Link href="/kerala-experience" className="hover:text-[#1B4332]">
            {isRtl ? 'جولات كيرلا' : 'Kerala Tours'}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#1B4332]">{title}</span>
        </nav>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#8C6D37]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {location}
              </span>
              <span aria-hidden="true" className="text-[#1B4332]/25">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#1B4332]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {duration}
              </span>
            </div>

            <h1 className="type-hero">{title}</h1>

            <p className="copy max-w-2xl">{description}</p>

            {/* Hero Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#1B4332]/12 bg-[#EAE5DC]">
              <PremiumImage
                src={tour.image}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            {/* Medical & Safety Note */}
            <div className="flex items-start gap-3 rounded-xl border border-[#D4A96A]/45 bg-white p-4 sm:p-5">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6D37]" aria-hidden="true" />
              <div className="space-y-1 text-sm leading-relaxed text-[#3D4A43]">
                <p className="font-semibold text-[#1B4332]">
                  {isRtl ? 'ملاحظة السلامة واللياقة للسفر' : 'Travel safety & medical clearance note'}
                </p>
                <p>{isRtl ? tour.safetyNoteAr : tour.safetyNoteEn}</p>
              </div>
            </div>
          </div>

          {/* Right Sticky Proposal & Comfort Card */}
          <aside className="space-y-5 rounded-2xl border border-[#1B4332]/15 bg-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-5">
            <div className="space-y-1.5 border-b border-dotted border-[#1B4332]/25 pb-4">
              <span className="eyebrow block">
                {isRtl ? 'عرض مخصص' : 'Custom proposal'}
              </span>
              <p className="text-base font-semibold text-[#1B4332]">
                {isRtl
                  ? 'يُحدَّد السعر حسب التواريخ وفئة الغرفة وعدد المسافرين.'
                  : 'Quoted upfront based on your dates, room tier & group size.'}
              </p>
            </div>

            <dl className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#1B4332]">
                    {isRtl ? 'مستوى المشي وإمكانية الكرسي المتحرك' : 'Walking & wheelchair access'}
                  </dt>
                  <dd className="text-[#4A5C52]">
                    {isRtl ? `${tour.walkingLevelAr} · ${tour.wheelchairAr}` : `${tour.walkingLevelEn} · ${tour.wheelchairEn}`}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#1B4332]/8 pt-3.5">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#1B4332]">
                    {isRtl ? 'زمن القيادة من المطار' : 'Drive time from airport'}
                  </dt>
                  <dd className="text-[#4A5C52]">{isRtl ? tour.driveTimeAr : tour.driveTimeEn}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#1B4332]/8 pt-3.5">
                <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#1B4332]">
                    {isRtl ? 'الطعام الحلال' : 'Halal dining'}
                  </dt>
                  <dd className="text-[#4A5C52]">{isRtl ? tour.halalAr : tour.halalEn}</dd>
                </div>
              </div>
            </dl>

            <div className="space-y-3 border-t border-dotted border-[#1B4332]/25 pt-5">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{isRtl ? 'اطلب عرض هذه الجولة عبر واتساب' : 'Request proposal on WhatsApp'}</span>
              </a>

              <Link
                href="/contact"
                className="flex min-h-11 w-full items-center justify-center rounded-xl border border-[#1B4332]/25 bg-[#FAF7F2] px-5 py-2.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-white"
              >
                {isRtl ? 'أو أرسل استفسارك عبر النموذج' : 'Or send an enquiry form'}
              </Link>
            </div>

            <p className="text-xs leading-relaxed text-[#5D6B64]">
              {isRtl
                ? 'تُشغَّل الإقامات والنقل عبر شركاء سياحة وضيافة مرخصين في كيرلا.'
                : 'Overnight stays and transport are operated by licensed local Kerala hospitality and tour partners.'}
            </p>
          </aside>
        </div>

        {/* Sample Itinerary */}
        <section className="space-y-6 border-t border-dotted border-[#1B4332]/25 pt-12">
          <div className="max-w-2xl space-y-2">
            <span className="eyebrow block">{isRtl ? 'المسار المقترح' : 'Sample itinerary'}</span>
            <h2 className="type-title">
              {isRtl ? 'جدول هادئ وقابل للتعديل.' : 'A calm, adjustable schedule.'}
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {tour.itinerary.map((day, i) => (
              <li
                key={i}
                className="space-y-2 rounded-2xl border border-[#1B4332]/12 bg-white p-6"
              >
                <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6D37]">
                  {isRtl ? day.dayAr : day.dayEn}
                </span>
                <h3 className="type-h4">{isRtl ? day.titleAr : day.titleEn}</h3>
                <p className="text-sm leading-relaxed text-[#3D4A43]">
                  {isRtl ? day.descAr : day.descEn}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Included / Excluded */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-[#1B4332]/12 bg-white p-6">
            <h2 className="type-h4">{isRtl ? 'ما يشمله العرض عادةً' : 'Typically included'}</h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#3D4A43]">
              {included.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2D6A4F]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#1B4332]/12 bg-[#F3EFE8] p-6">
            <h2 className="type-h4">{isRtl ? 'غير مشمول' : 'Not included'}</h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#3D4A43]">
              {excluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D37]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        {tour.faqs.length > 0 && (
          <section className="space-y-5 border-t border-dotted border-[#1B4332]/25 pt-12">
            <h2 className="type-title">{isRtl ? 'أسئلة شائعة' : 'Common questions'}</h2>
            <div className="divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25">
              {tour.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group py-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-start">
                    <h3 className="type-h4 group-open:text-[#2D6A4F]">
                      {isRtl ? faq.qAr : faq.qEn}
                    </h3>
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#5D6B64] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#3D4A43]">
                    {isRtl ? faq.aAr : faq.aEn}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Explore More */}
        <section className="space-y-6 border-t border-dotted border-[#1B4332]/25 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="type-title">{isRtl ? 'جولات أخرى في كيرلا' : 'Other Kerala tours'}</h2>
            <Link
              href="/kerala-experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 hover:decoration-[#1B4332]"
            >
              {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              <span>{isRtl ? 'كل الجولات' : 'All tours'}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {otherTours.map((item) => (
              <Link
                key={item.slug}
                href={`/kerala-experience/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#1B4332]/12 bg-white transition-colors hover:border-[#1B4332]/35"
              >
                <div className="relative h-40 w-full overflow-hidden bg-[#EAE5DC]">
                  <PremiumImage
                    src={item.image}
                    alt={isRtl ? item.titleAr : item.titleEn}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1 p-4">
                  <p className="text-xs font-medium text-[#8C6D37]">
                    {isRtl ? item.durationAr : item.durationEn}
                  </p>
                  <h3 className="type-h4 group-hover:text-[#2D6A4F]">
                    {isRtl ? item.titleAr : item.titleEn}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
