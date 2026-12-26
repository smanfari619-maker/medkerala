import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { Metadata } from 'next';
import { ShieldCheck, MessageCircle } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getItemListSchema } from '@/lib/schemas';
import { KERALA_TOURS } from '@/lib/tours';
import { SITE_CONFIG } from '@/lib/config';
import { Link } from '@/i18n/routing';
import ToursGridClient from '@/components/tours/ToursGridClient';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/kerala-experience',
    title: isAr
      ? 'جولات كيرلا المريحة للمرضى والمرافقين | علاج في كيرلا'
      : 'Kerala Guided Recovery Tours & Companion Stays | TreatInKerala',
    description: isAr
      ? 'استكشف جولات كيرلا الهادئة المنسقة عبر شركاء مرخصين: المياه الخلفية، مونار، كوتشين، تيكادي، واياناد، وفاركالا. مقترح مخصص حسب التواريخ والراحة الحركية.'
      : 'Private, gentle Kerala tours coordinated with licensed local partners for family companions and cleared recovery stays: Alleppey houseboats, Munnar, Kochi, Thekkady, Wayanad & Varkala.',
  });
}

export default async function KeralaExperiencePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'جولات كيرلا' : 'Kerala Tours', url: `https://www.treatinkerala.com/${locale}/kerala-experience` },
  ]);

  const itemListSchema = getItemListSchema(
    isRtl ? 'جولات كيرلا الموجهة والمريحة' : 'Kerala Guided Recovery & Companion Tours',
    KERALA_TOURS.map((tour) => ({
      name: isRtl ? tour.titleAr : tour.titleEn,
      url: `https://www.treatinkerala.com/${locale}/kerala-experience/${tour.slug}`,
    }))
  );

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <div className="container-site space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="eyebrow block">
            {isRtl ? 'جولات وإقامات هادئة' : 'Guided tours & recovery stays'}
          </span>
          <h1 className="type-hero">
            {isRtl ? 'اكتشف كيرلا بإيقاع هادئ ومريح.' : 'Experience Kerala at a gentle pace.'}
          </h1>
          <p className="copy max-w-2xl">
            {isRtl
              ? 'رحلات خاصة ومنسقة بالتعاون مع شركاء سياحة وضيافة مرخصين في كيرلا، مصممة لمرافقي المرضى أو للضيوف بعد موافقة الطبيب المعالج. نرسل عرضاً مكتوباً مخصصاً حسب التواريخ وعدد المسافرين.'
              : 'Private, unhurried journeys coordinated with licensed Kerala hospitality and tour partners — designed for family companions, pre-treatment stays, and guests cleared for travel by their doctor. Every itinerary is quoted in a custom written proposal.'}
          </p>
        </div>

        {/* Filterable Tour Cards */}
        <ToursGridClient tours={KERALA_TOURS} locale={locale} />

        {/* Transparency & Safety Note */}
        <div className="rounded-2xl border border-[#1B4332]/15 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1B4332]">
                <ShieldCheck className="h-4.5 w-4.5 text-[#2D6A4F]" aria-hidden="true" />
                <span>
                  {isRtl ? 'ملاحظة السلامة والتنسيق المرخص' : 'Safety & licensed partner note'}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#3D4A43]">
                {isRtl
                  ? 'تُنفَّذ الإقامات والرحلات الليلية بالتعاون مع مشغلي سياحة وضيافة مرخصين محلياً في كيرلا. بالنسبة للمرضى بعد الجراحة، يرجى عدم حجز أي جولة برية أو بحرية إلا بعد الحصول على موافقة الطبيب المعالج، مع إبلاغنا مسبقاً بأي احتياجات حركية أو غذائية حلال.'
                  : 'Overnight stays and transport are operated by licensed local Kerala hospitality and tour partners. Recovering patients should always confirm fit-to-travel clearance with their treating physician before booking road or boat excursions. Share any wheelchair or Halal dining needs upfront so we plan accordingly.'}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch shrink-0">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                  isRtl
                    ? 'مرحباً علاج في كيرلا، أود عرضاً مخصصاً لجولة مريحة في كيرلا لعائلتي.'
                    : 'Hello TreatInKerala, I would like a custom proposal for a gentle Kerala tour for my family.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-12 justify-center gap-2 px-6 py-3 text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{isRtl ? 'اطلب عرض جولة عبر واتساب' : 'Request tour proposal'}</span>
              </a>
              <Link
                href="/packages"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#1B4332]/25 px-5 py-2.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF7F2]"
              >
                {isRtl ? 'عرض باقات التنسيق الطبي' : 'View concierge packages'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
