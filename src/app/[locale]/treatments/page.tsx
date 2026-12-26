import React from 'react';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { TREATMENTS, TREATMENT_PACKAGES } from '@/lib/data';
import TreatmentListClient from '@/components/treatments/TreatmentListClient';
import { getBreadcrumbSchema, getItemListSchema } from '@/lib/schemas';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/treatments',
    title: isAr
      ? 'العلاجات الطبية والتقليدية في كيرلا | علاج في كيرلا'
      : 'Medical & Traditional Treatments in Kerala | TreatInKerala',
    description: isAr
      ? 'استكشف قائمة العلاجات والعمليات الطبية والتقليدية في كيرلا بالهند. جراحة القلب، استبدال المفاصل، علاج العقم، الأيورفيدا، علاج الأورام وجراحة الأعصاب بأسعار منافسة.'
      : 'Explore medical, surgical, and traditional Ayurvedic treatments in Kerala, India. Low cost cardiac bypass, orthopaedics, dental care, IVF, oncology, neurosurgery, and gastroenterology.',
  });
}

export default async function TreatmentsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tCommon = await getTranslations({ locale, namespace: 'Common' });

  const isRtl = locale === 'ar';

  const learnMoreText = tCommon('learnMore');

  // Price span and count come straight from the treatment data, so the direct
  // answer below can never disagree with the pages it links to.
  const treatmentCount = TREATMENTS.length;
  const minCost = Math.min(...TREATMENTS.map((t) => t.costTable.keralaMin));
  const maxCost = Math.max(...TREATMENTS.map((t) => t.costTable.keralaMax));
  const minCostLabel = `$${minCost.toLocaleString()}`;
  const maxCostLabel = `$${maxCost.toLocaleString()}`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'العلاجات' : 'Treatments', url: `https://www.treatinkerala.com/${locale}/treatments` }
  ]);

  const itemListSchema = getItemListSchema(
    isRtl ? 'العلاجات الطبية والتقليدية في كيرلا' : 'Medical and traditional treatments in Kerala',
    TREATMENTS.map((t) => ({
      name: isRtl ? t.nameAr : t.name,
      url: `https://www.treatinkerala.com/${locale}/treatments/${t.slug}`,
    }))
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] page-top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <div className="container-site">
        {/* Page header */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="eyebrow">
              {locale === 'ar' ? 'التخصصات العلاجية' : 'Medical specialities'}
            </span>
            <h1 className="type-hero">
              {locale === 'ar'
                ? 'العلاجات الطبية والتقليدية في كيرلا'
                : 'Medical & Traditional Treatments in Kerala'}
            </h1>
            <p className="copy max-w-2xl">
              {locale === 'ar'
                ? `تنسق علاج في كيرلا ${treatmentCount} فئة علاجية في مستشفيات معتمدة من JCI و NABH ومراكز أيورفيدا في كيرلا. تبدأ الأسعار الاسترشادية لعام 2026 من ${minCostLabel} وحتى ${maxCostLabel}، وتُعتمد التكلفة النهائية بعد مراجعة تقاريرك الطبية.`
                : `TreatInKerala coordinates ${treatmentCount} treatment categories across JCI & NABH accredited hospitals and Ayurveda centres in Kerala. Indicative 2026 prices run from ${minCostLabel} to ${maxCostLabel}; your final cost is confirmed after your medical reports are reviewed.`}
            </p>
          </div>

          <Link
            href="/faq"
            className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
          >
            {locale === 'ar' ? 'اعرف المزيد عن الفوترة' : 'How pricing works'}
          </Link>
        </div>

        {/* Treatments list */}
        <TreatmentListClient
          treatments={TREATMENTS}
          packages={TREATMENT_PACKAGES}
          locale={locale}
          learnMoreText={learnMoreText}
        />
      </div>

      {/* CTA band — one line, one action */}
      <div className="bg-[#1B4332] section-y text-white">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <h2 className="type-title text-white">
              {locale === 'ar'
                ? 'لم تجد علاجك ضمن القائمة؟'
                : 'Need a treatment not listed here?'}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/70">
              {locale === 'ar'
                ? 'شاركنا حالتك وسنعد لك تقديراً مفصلاً.'
                : 'Share your case and we will prepare a detailed estimate.'}
            </p>
            <div className="pt-1">
              <Link
                href="/get-estimate"
                className="btn-primary min-h-12 bg-white px-7 py-3.5 text-base text-[#1B4332] hover:bg-[#FAF7F2]"
              >
                {tCommon('getEstimate')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
