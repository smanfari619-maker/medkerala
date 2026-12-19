'use client';

import React from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';
import { INDICATIVE_PRICING, PRICING_DISCLAIMER, formatUsdRange, formatAedRange } from '@/lib/pricing';

interface TreatmentItem {
  id: string;
  titleEn: string;
  titleAr: string;
  keralaPriceUsd: string;
  keralaPriceAed: string;
  typicalStayEn: string;
  typicalStayAr: string;
  hospitalEn: string;
  hospitalAr: string;
  slug: string;
}

const TREATMENTS: TreatmentItem[] = [
  {
    id: 'cardiac',
    titleEn: 'Cardiac Surgery & Valve Repair',
    titleAr: 'جراحة القلب المفتوح واستبدال الصمامات',
    keralaPriceUsd: formatUsdRange(INDICATIVE_PRICING.cardiac.keralaMin, INDICATIVE_PRICING.cardiac.keralaMax),
    keralaPriceAed: formatAedRange(INDICATIVE_PRICING.cardiac.keralaMin, INDICATIVE_PRICING.cardiac.keralaMax),
    typicalStayEn: '10–14 days stay',
    typicalStayAr: 'إقامة ١٠–١٤ يوماً',
    hospitalEn: 'Aster MIMS & Meitra',
    hospitalAr: 'أستر ميمز وميترا',
    slug: '/treatments/cardiac',
  },
  {
    id: 'ortho',
    titleEn: 'Knee & Hip Joint Replacement',
    titleAr: 'استبدال مفصل الركبة والحوض',
    keralaPriceUsd: formatUsdRange(INDICATIVE_PRICING.orthopaedics.keralaMin, INDICATIVE_PRICING.orthopaedics.keralaMax),
    keralaPriceAed: formatAedRange(INDICATIVE_PRICING.orthopaedics.keralaMin, INDICATIVE_PRICING.orthopaedics.keralaMax),
    typicalStayEn: '7–12 days stay',
    typicalStayAr: 'إقامة ٧–١٢ يوماً',
    hospitalEn: 'Baby Memorial & Aster',
    hospitalAr: 'بيبي ميموريال وأستر',
    slug: '/treatments/orthopaedics',
  },
  {
    id: 'ayurveda',
    titleEn: 'Ayurveda Panchakarma & Detox',
    titleAr: 'الأيورفيدا والبانشاكارما والاستشفاء',
    keralaPriceUsd: formatUsdRange(INDICATIVE_PRICING.ayurveda.keralaMin, INDICATIVE_PRICING.ayurveda.keralaMax),
    keralaPriceAed: formatAedRange(INDICATIVE_PRICING.ayurveda.keralaMin, INDICATIVE_PRICING.ayurveda.keralaMax),
    typicalStayEn: '14–21 days retreat',
    typicalStayAr: 'إقامة ١٤–٢١ يوماً',
    hospitalEn: 'Kottakkal Arya Vaidya Partners',
    hospitalAr: 'مراكز كوتاكال الشريكة',
    slug: '/ayurveda',
  },
  {
    id: 'oncology',
    titleEn: 'Oncology & Precision Radiotherapy',
    titleAr: 'علاج الأورام والعلاج الإشعاعي الدقيق',
    keralaPriceUsd: formatUsdRange(INDICATIVE_PRICING.oncology.keralaMin, INDICATIVE_PRICING.oncology.keralaMax),
    keralaPriceAed: formatAedRange(INDICATIVE_PRICING.oncology.keralaMin, INDICATIVE_PRICING.oncology.keralaMax),
    typicalStayEn: '14–20 days care',
    typicalStayAr: 'رعاية ١٤–٢٠ يوماً',
    hospitalEn: 'MVR Cancer Centre & Aster',
    hospitalAr: 'مركز MVR وأستر ميمز',
    slug: '/treatments/oncology',
  },
  {
    id: 'dental',
    titleEn: 'Full Mouth Dental Implants',
    titleAr: 'زراعة الأسنان وتجميل الابتسامة',
    keralaPriceUsd: formatUsdRange(INDICATIVE_PRICING.dental.keralaMin, INDICATIVE_PRICING.dental.keralaMax),
    keralaPriceAed: formatAedRange(INDICATIVE_PRICING.dental.keralaMin, INDICATIVE_PRICING.dental.keralaMax),
    typicalStayEn: '3–7 days stay',
    typicalStayAr: 'إقامة ٣–٧ أيام',
    hospitalEn: 'NABH Dental Centres',
    hospitalAr: 'مراكز الأسنان المعتمدة',
    slug: '/treatments/dental',
  },
];

export default function TreatmentCostCarousel() {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  return (
    <section className="section-y border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2]">
      <div className="container-site">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">
              {isRtl ? 'شفافية التكاليف' : 'Transparent pricing'}
            </span>
            <h2 className="type-title">
              {isRtl ? 'رعاية بتكلفة مباشرة من المستشفى.' : 'Care at direct hospital rates.'}
            </h2>
          </div>

        </div>

        <ul className="mt-10 grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((item) => (
            <li key={item.id} className="flex">
              <Link
                href={item.slug}
                className="flex flex-1 flex-col justify-between gap-6 border-e border-b border-dotted border-[#1B4332]/25 p-5 transition-colors hover:bg-white sm:p-6"
              >
                <div className="space-y-3">
                  <h3 className="type-h4">
                    {isRtl ? item.titleAr : item.titleEn}
                  </h3>
                  <p dir="ltr" className="font-display text-lg font-medium tabular-nums text-[#1B4332] sm:text-xl">
                    {isRtl ? item.keralaPriceAed : item.keralaPriceUsd}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-[#5D6B64]">
                  {isRtl ? item.hospitalAr : item.hospitalEn}
                  <span aria-hidden="true" className="mx-1.5 text-[#1B4332]/25">·</span>
                  {isRtl ? item.typicalStayAr : item.typicalStayEn}
                </p>
              </Link>
            </li>
          ))}

          <li className="hidden sm:flex">
            <Link
              href="/treatments"
              className="flex flex-1 items-start justify-between gap-4 border-e border-b border-dotted border-[#1B4332]/25 p-5 transition-colors hover:bg-white sm:p-6"
            >
              <span className="type-h4">
                {isRtl ? 'كل العلاجات' : 'All treatments'}
              </span>
              <ArrowRight className={`mt-1 h-4 w-4 shrink-0 ${isRtl ? 'rotate-180' : ''}`} />
            </Link>
          </li>
        </ul>

        <p className="mt-4 text-xs leading-relaxed text-[#5D6B64]">
          {isRtl ? PRICING_DISCLAIMER.ar : PRICING_DISCLAIMER.en}
        </p>
      </div>
    </section>
  );
}
