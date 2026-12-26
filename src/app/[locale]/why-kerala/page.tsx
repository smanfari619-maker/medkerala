import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { Metadata } from 'next';
import { getBreadcrumbSchema } from '@/lib/schemas';
import { buildPageMetadata } from '@/lib/seo';
import ContactCta from '@/components/common/ContactCta';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/why-kerala',
    title: isAr
      ? 'لماذا العلاج في كيرلا؟ | علاج في كيرلا'
      : 'Why Choose Kerala for Treatment | TreatInKerala',
    description: isAr
      ? 'اكتشف مزايا السياحة العلاجية في كيرلا - تغطية شاملة لكافة أنحاء كيرلا، طواقم متخصصة في كوتشين (إرناكولام) وكالكوت وكوتاكال، وتوفير 60-80% في التكاليف الطبية.'
      : 'Learn why Kerala is a premier global medical destination. Full statewide coverage with dedicated patient coordinators in Kochi (Ernakulam), Calicut, and Kottakkal.',
  });
}

export default async function WhyKeralaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'لماذا كيرلا' : 'Why Kerala', url: `https://www.treatinkerala.com/${locale}/why-kerala` },
  ]);

  const stats = [
    { value: '100+', labelEn: 'Accredited hospitals', labelAr: 'مستشفى معتمد' },
    { value: '2,500+', labelEn: 'Specialist doctors', labelAr: 'طبيب مختص' },
    { value: '60–80%', labelEn: 'Lower cost', labelAr: 'تكلفة أقل' },
    { value: '100%', labelEn: 'Statewide reach', labelAr: 'تغطية شاملة' },
  ];

  const regionalHubs = [
    {
      id: 'kochi',
      nameEn: 'Kochi (Ernakulam)',
      nameAr: 'كوتشين (إرناكولام)',
      tagEn: 'Metropolitan medical capital',
      tagAr: 'العاصمة الطبية الكبرى',
      descEn: 'Organ transplants, robotic oncology and multi-specialty care.',
      descAr: 'زراعة الأعضاء، جراحة الأورام بالروبوت، والرعاية متعددة التخصصات.',
      hospitals: [
        'Aster Medcity (Kochi)',
        'Amrita Institute of Medical Sciences (AIMS)',
        'VPS Lakeshore Hospital',
        'Rajagiri Hospital (Aluva, Kochi)',
      ],
      airportInfoEn: 'Cochin International Airport (COK), 20–35 minutes to partner hospitals.',
      airportInfoAr: 'مطار كوتشين الدولي (COK)، على ٢٠–٣٥ دقيقة من المستشفيات الشريكة.',
    },
    {
      id: 'calicut',
      nameEn: 'Calicut (Kozhikode)',
      nameAr: 'كوزيكود (كالكوت)',
      tagEn: 'Northern tertiary care',
      tagAr: 'رعاية تخصصية في الشمال',
      descEn: 'Robotic joint replacement and cardiac surgery.',
      descAr: 'جراحات المفاصل بالروبوت وجراحة القلب.',
      hospitals: [
        'Aster MIMS (Calicut)',
        'Meitra Hospital (Robotic Center)',
        'Baby Memorial Hospital',
        'Iqraa International Hospital',
      ],
      airportInfoEn: 'Calicut International Airport (CCJ), 20–30 minutes to hospital suites.',
      airportInfoAr: 'مطار كوزيكود الدولي (CCJ)، على ٢٠–٣٠ دقيقة من المستشفيات.',
    },
    {
      id: 'kottakkal',
      nameEn: 'Kottakkal (Malappuram)',
      nameAr: 'كوتاكال (مالابورام)',
      tagEn: 'Ayurveda capital',
      tagAr: 'عاصمة الأيورفيدا',
      descEn: 'Home of Kottakkal Arya Vaidya Sala, founded 1902.',
      descAr: 'مقر كوتاكال آريا فايديا شالا، تأسست عام 1902.',
      hospitals: [
        'Kottakkal Arya Vaidya Sala (AVS)',
        'AVS Ayurvedic Hospital & Research Centre',
        'Aster MIMS Kottakkal',
        'Partner Green Leaf Wellness Resorts',
      ],
      airportInfoEn: '35 minutes from Calicut International Airport (CCJ), with wheelchair support.',
      airportInfoAr: '٣٥ دقيقة من مطار كوزيكود الدولي (CCJ)، مع دعم للكراسي المتحركة.',
    },
  ];

  const costs = [
    { nameEn: 'Kerala, India', nameAr: 'كيرلا، الهند', value: isRtl ? '٤,٥٠٠ – ٨,٥٠٠ دولار' : '$4,500 – $8,500', usd: '$4,500 – $8,500' },
    { nameEn: 'United Arab Emirates', nameAr: 'الإمارات', value: '$18,000', usd: '$18,000' },
    { nameEn: 'United Kingdom', nameAr: 'المملكة المتحدة', value: '$26,000', usd: '$26,000' },
    { nameEn: 'United States', nameAr: 'الولايات المتحدة', value: '$48,000', usd: '$48,000' },
  ];

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="container-site">
        {/* Header */}
        <div className="mb-10 max-w-2xl space-y-4">
          <span className="eyebrow">{isRtl ? 'لماذا كيرلا' : 'Why Kerala'}</span>
          <h1 className="type-hero">
            {isRtl ? 'لماذا يختار المرضى كيرلا؟' : 'Why patients choose Kerala.'}
          </h1>
          <p className="copy max-w-xl">
            {isRtl
              ? 'تغطي خدماتنا كيرلا بالكامل، مع طواقم ومنسقين في كوتشين وكالكوت وكوتاكال.'
              : 'We cover all of Kerala, with coordinators in Kochi, Calicut and Kottakkal.'}
          </p>
        </div>

        {/* Numbers */}
        <dl className="grid grid-cols-2 border-s border-t border-dotted border-[#1B4332]/25 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6"
            >
              <dt className="text-xs font-semibold text-[#5D6B64]">
                {isRtl ? stat.labelAr : stat.labelEn}
              </dt>
              <dd dir="ltr" className="mt-2 font-display text-2xl font-medium text-[#1B4332] tabular-nums sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Regional hubs */}
        <div className="mt-16">
          <h2 className="type-title max-w-xl">
            {isRtl ? 'مكاتبنا الميدانية.' : 'Our on-ground desks.'}
          </h2>

          <div className="mt-8 grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 lg:grid-cols-3">
            {regionalHubs.map((hub) => (
              <div
                key={hub.id}
                className="flex flex-col gap-5 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6"
              >
                <div>
                  <span className="eyebrow block">
                    {isRtl ? hub.tagAr : hub.tagEn}
                  </span>
                  <h3 className="type-h4 mt-2">{isRtl ? hub.nameAr : hub.nameEn}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5C52]">
                    {isRtl ? hub.descAr : hub.descEn}
                  </p>
                </div>

                <ul className="divide-y divide-dotted divide-[#1B4332]/25 border-t border-dotted border-[#1B4332]/25 text-sm text-[#3D4A43]">
                  {hub.hospitals.map((h) => (
                    <li key={h} className="py-2">{h}</li>
                  ))}
                </ul>

                <p className="text-xs leading-relaxed text-[#5D6B64]">
                  {isRtl ? hub.airportInfoAr : hub.airportInfoEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Cost comparison */}
        <div className="mt-16">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">{isRtl ? 'مقارنة التكاليف' : 'Cost comparison'}</span>
            <h2 className="type-title">
              {isRtl ? 'تكلفة الجراحة بالدولار.' : 'Surgery cost in US dollars.'}
            </h2>
          </div>

          <dl className="mt-8 max-w-3xl divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25">
            {costs.map((row) => (
              <div key={row.nameEn} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-sm text-[#3D4A43]">{isRtl ? row.nameAr : row.nameEn}</dt>
                <dd dir="ltr" className="font-display text-base font-medium text-[#1B4332] tabular-nums sm:text-lg">
                  {isRtl ? row.value : row.usd}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-xs text-[#5D6B64]">
            {isRtl
              ? 'تكلفة استرشادية لعمليات القلب والمفاصل في مستشفيات معتمدة.'
              : 'Indicative costs for cardiac and orthopaedic procedures at accredited hospitals.'}
          </p>
        </div>

        {/* Tamil Nadu */}
        <div className="mt-16 max-w-3xl">
          <span className="eyebrow">{isRtl ? 'تاميل نادو' : 'Tamil Nadu'}</span>
          <h2 className="type-title mt-3">
            {isRtl ? 'شراكات في تشيناي وفيلور.' : 'Partnerships in Chennai and Vellore.'}
          </h2>
          <p className="copy mt-4 max-w-xl">
            {isRtl
              ? 'لحالات معقدة، نمتد أيضاً إلى مستشفى كلية الطب المسيحية (CMC Vellore) وأبولو تشيناي.'
              : 'For complex cases we also extend to Christian Medical College (CMC Vellore) and Apollo Chennai.'}
          </p>

          <ul className="mt-8 divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25">
            <li className="py-4">
              <h3 className="type-h4">{isRtl ? 'CMC فيلور' : 'CMC Vellore'}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'علاجات الدم والسرطان المعقدة وزراعة النخاع.'
                  : 'Complex haematology, bone marrow transplant and rare disorders.'}
              </p>
            </li>
            <li className="py-4">
              <h3 className="type-h4">{isRtl ? 'أبولو تشيناي' : 'Apollo Chennai'}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'جراحات القلب وعلاج الأورام بالبروتونات.'
                  : 'Cardiac surgery and proton-beam oncology.'}
              </p>
            </li>
          </ul>
        </div>

        {/* One action */}
        <div className="mt-16 max-w-3xl space-y-5 border-t border-dotted border-[#1B4332]/25 pt-10">
          <h2 className="type-title">
            {isRtl ? 'تحدث مع منسق طبي.' : 'Talk to a medical coordinator.'}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#4A5C52]">
            {isRtl
              ? 'أرسل تقاريرك لنحدد لك المستشفى والمدينة المناسبين.'
              : 'Send your reports and we will match you to the right hospital and city.'}
          </p>
          <ContactCta
            locale={locale}
            tone="light"
            topic="Why Kerala: Talk to a Coordinator"
            waMessage={isRtl
              ? 'مرحباً، أود الاستفسار عن العلاج في كيرلا وخيارات المستشفيات.'
              : 'Hello TreatInKerala team, I would like to inquire about hospitals and medical treatment in Kerala.'}
          />
        </div>
      </div>
    </div>
  );
}
