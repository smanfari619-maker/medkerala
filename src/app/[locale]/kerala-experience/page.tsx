import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/kerala-experience',
    title: isAr ? 'تجربة السياحة في كيرلا والتعافي | علاج في كيرلا' : 'Kerala Tourism & Rejuvenation | TreatInKerala',
    description: isAr
      ? 'استمتع بالاستشفاء في أحضان الطبيعة الاستوائية بكيرلا. جولات قوارب هادئة، منتجعات صحية وتلال خضراء تساعدك على التعافي السريع.'
      : 'Combine world-class healthcare with serene nature. Explore Kerala houseboats, hill stations, and tropical climates optimized for healing.',
  });
}

export default async function KeralaExperiencePage({ params }: Props) {
  const { locale } = await params;
  const tCommon = await getTranslations({ locale, namespace: 'Common' });
  const isRtl = locale === 'ar';

  const tours = [
    {
      titleEn: 'Backwater houseboat cruise',
      titleAr: 'جولة قوارب في المياه الخلفية',
      locEn: 'Alleppey / Kumarakom',
      locAr: 'ألباي / كوماراكوم',
      durationEn: '1 day, overnight',
      durationAr: 'يوم واحد مع مبيت',
      descEn: 'A traditional wooden houseboat through Kerala’s palm-lined canals, with meals cooked on board.',
      descAr: 'قارب خشبي تقليدي في قنوات كيرلا، مع وجبات تُعد على متنه.',
    },
    {
      titleEn: 'Munnar tea gardens and spice farms',
      titleAr: 'شاي مونار ومزارع البهارات',
      locEn: 'Munnar / Thekkady',
      locAr: 'مونار / تيكادي',
      durationEn: '2 days, one night',
      durationAr: 'يومان مع ليلة',
      descEn: 'Tea-covered valleys and farms growing cardamom, pepper and vanilla.',
      descAr: 'تلال الشاي ومزارع الهيل والفلفل والفانيليا.',
    },
    {
      titleEn: 'Kappad beach',
      titleAr: 'شاطئ كاباد',
      locEn: 'Kappad, Calicut',
      locAr: 'كاباد، كاليكوت',
      durationEn: 'Half day',
      durationAr: 'نصف يوم',
      descEn: 'Quiet sands where Vasco da Gama landed in 1498, suited to evening walks during recovery.',
      descAr: 'شاطئ هادئ حيث رسا فاسكو دا غاما عام ١٤٩٨، مناسب للمشي المسائي أثناء التعافي.',
    },
  ];

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <div className="container-site">
        {/* Header */}
        <div className="mb-10 max-w-2xl space-y-4">
          <span className="eyebrow block">{isRtl ? 'بين المواعيد' : 'Between appointments'}</span>
          <h1 className="type-hero">
            {isRtl ? 'كيرلا بين المواعيد.' : 'Kerala between appointments.'}
          </h1>
          <p className="copy">
            {isRtl
              ? 'المياه الخلفية والتلال والشواطئ للمرضى ومرافقيهم.'
              : 'Backwaters, hills and beaches for recovering patients and their companions.'}
          </p>
        </div>

        {/* Tours */}
        <ul className="grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <li key={tour.titleEn} className="flex">
              <div className="flex flex-1 flex-col justify-between gap-6 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6">
                <div className="space-y-2">
                  <h2 className="type-h4">{isRtl ? tour.titleAr : tour.titleEn}</h2>
                  <p className="text-sm leading-relaxed text-[#4A5C52]">
                    {isRtl ? tour.descAr : tour.descEn}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#5D6B64]">
                  {isRtl ? tour.locAr : tour.locEn}
                  <span aria-hidden="true" className="mx-1.5 text-[#1B4332]/25">·</span>
                  {isRtl ? tour.durationAr : tour.durationEn}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Companions */}
        <div className="mt-16 max-w-3xl space-y-5 border-t border-dotted border-[#1B4332]/25 pt-10">
          <span className="eyebrow block">{isRtl ? 'لمرافقيك' : 'For companions'}</span>
          <h2 className="type-title">
            {isRtl ? 'دعم يرافقك.' : 'Support for companions.'}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#4A5C52]">
            {isRtl
              ? 'بينما يكون المريض في المستشفى، نرتب للمرافق جولة وتنقلات وفندقاً قريباً.'
              : 'While the patient is at the hospital, we arrange sightseeing, shopping and a hotel nearby.'}
          </p>

          <ul className="divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25 text-sm leading-relaxed text-[#3D4A43]">
            <li className="py-2.5">{isRtl ? 'إقامة مريحة قريبة من المريض' : 'A comfortable stay close to the patient'}</li>
            <li className="py-2.5">{isRtl ? 'دعم متاح على مدار الساعة' : 'A support desk available around the clock'}</li>
          </ul>

          <div className="pt-1">
            <Link
              href="/get-estimate"
              className="btn-primary min-h-12 px-7 py-3.5 text-base"
            >
              {tCommon('getEstimate')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
