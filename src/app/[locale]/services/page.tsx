import React from 'react';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schemas';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/services',
    title: isAr ? 'الخدمات الطبية والتنسيقية | علاج في كيرلا' : 'End-to-End Coordination Services | TreatInKerala',
    description: isAr
      ? 'تعرف على خدماتنا الشاملة للسياحة العلاجية في كيرلا - استشارات الأطباء، التأشيرات، الاستقبال، الإقامة، المترجم الطبي، وجولات التعافي.'
      : 'Explore our complete medical travel services in Kerala. We arrange hospital bookings, medical visas, airport pickup, accommodation, and translator support.',
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tServices = await getTranslations({ locale, namespace: 'Services' });
  const tCommon = await getTranslations({ locale, namespace: 'Common' });
  const isRtl = locale === 'ar';

  const services = [
    { key: 'hospital' },
    { key: 'estimate' },
    {
      key: 'telehealth',
      titleEn: 'Pre-travel telehealth',
      titleAr: 'استشارة مرئية قبل السفر',
      descEn: 'A secure video call with your specialist before you book flights.',
      descAr: 'مكالمة مرئية آمنة مع الطبيب المختص قبل حجز تذاكر الطيران.',
    },
    { key: 'visa' },
    { key: 'pickup' },
    { key: 'emergency' },
    { key: 'hotel' },
    {
      key: 'splitcare',
      titleEn: 'Post-treatment follow-up',
      titleAr: 'متابعة بعد العلاج',
      descEn: 'Coordinated follow-ups and video check-ups with your surgeon once you return home.',
      descAr: 'تنسيق مواعيد المتابعة والفحوصات المرئية مع طبيبك بعد العودة.',
    },
  ];

  const included = [
    locale === 'ar' ? 'البحث عن المستشفى وحجز الموعد' : 'Hospital search and appointment booking',
    locale === 'ar' ? 'الاستقبال من المطار وتوصيل المغادرة' : 'Airport pickup and drop-off',
    locale === 'ar' ? 'منسق شخصي متاح ٢٤/٧' : 'Personal coordinator, 24/7',
    locale === 'ar' ? 'ترجمة التقارير الطبية' : 'Translation of medical reports',
    locale === 'ar' ? 'خطاب دعوة التأشيرة من المستشفى' : 'Visa invitation letter from the hospital',
    locale === 'ar' ? 'شريحة اتصال محلية عند الوصول' : 'Local SIM card on arrival',
    locale === 'ar' ? 'حجز الفندق أو الشقق المفروشة' : 'Hotel or serviced apartment booking',
  ];

  const paidSeparately = [
    locale === 'ar' ? 'تذاكر الطيران ورسوم التأشيرة الحكومية' : 'Flight tickets and government visa fees',
    locale === 'ar' ? 'الوجبات والمصاريف الشخصية' : 'Meals and personal expenses',
    locale === 'ar' ? 'الجولات السياحية والمترجم المرافق' : 'Tour packages and companion sightseeing',
  ];

  const policy = [
    {
      titleEn: 'Upfront package fees',
      titleAr: 'رسوم باقات واضحة مسبقاً',
      descEn: 'Coordination, interpreter and transfer packages are quoted in writing before you travel.',
      descAr: 'تُحدَّد باقات التنسيق والترجمة والتوصيل كتابياً قبل السفر.',
    },
    {
      titleEn: 'Direct hospital billing',
      titleAr: 'فوترة مباشرة من المستشفى',
      descEn: 'You pay the hospital tariff directly against its official invoice, with no hidden markup.',
      descAr: 'تدفع تسعيرة المستشفى مباشرة مقابل الفاتورة الرسمية دون أي زيادة مخفية.',
    },
    {
      titleEn: 'Clear scope of work',
      titleAr: 'نطاق خدمة محدد',
      descEn: 'Every inclusion and third-party cost is listed clearly so there are no surprises on arrival.',
      descAr: 'نوضح كل خدمة مشمولة وأي تكاليف طرف ثالث مسبقاً لتفادي أي مفاجآت عند الوصول.',
    },
  ];

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'الخدمات' : 'Services', url: `https://www.treatinkerala.com/${locale}/services` },
  ]);

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="container-site">
        {/* Header */}
        <div className="mb-10 max-w-2xl space-y-4">
          <span className="eyebrow">{locale === 'ar' ? 'مظلة الرعاية الشاملة' : 'End-to-end care'}</span>
          <h1 className="type-hero">
            {locale === 'ar' ? 'الخدمات في كيرلا.' : 'Medical travel services in Kerala.'}
          </h1>
          <p className="copy max-w-xl">
            {locale === 'ar'
              ? 'من اختيار المستشفى إلى الاستقبال والإقامة والتأشيرة — نتولى كل التفاصيل.'
              : 'From hospital choice to airport pickup, accommodation and visa help — we coordinate the details.'}
          </p>
        </div>

        {/* Services */}
        <ul className="grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc) => {
            const title = 'titleEn' in svc && svc.titleEn ? (isRtl ? svc.titleAr : svc.titleEn) : tServices(`${svc.key}.title`);
            const desc = 'descEn' in svc && svc.descEn ? (isRtl ? svc.descAr : svc.descEn) : tServices(`${svc.key}.desc`);

            return (
              <li key={svc.key} className="flex">
                <div className="flex flex-1 flex-col gap-2 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6">
                  <h2 className="type-h4">{title}</h2>
                  <p className="text-sm leading-relaxed text-[#4A5C52]">{desc}</p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Included / paid separately */}
        <div className="mt-16">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">{locale === 'ar' ? 'شفافية التكاليف' : 'Transparent pricing'}</span>
            <h2 className="type-title">
              {locale === 'ar' ? 'ما الذي تشمله التكلفة؟' : 'What is included.'}
            </h2>
          </div>

          <div className="mt-8 grid gap-10 border-t border-dotted border-[#1B4332]/25 pt-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="type-h4">
                {locale === 'ar' ? 'مشمول في تنسيقنا' : 'Included in our coordination'}
              </h3>
              <ul className="mt-4 divide-y divide-dotted divide-[#1B4332]/25 text-sm leading-relaxed text-[#3D4A43]">
                {included.map((item) => (
                  <li key={item} className="py-2.5">{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-h4">
                {locale === 'ar' ? 'يُدفع بشكل منفصل' : 'Paid separately'}
              </h3>
              <ul className="mt-4 divide-y divide-dotted divide-[#1B4332]/25 text-sm leading-relaxed text-[#3D4A43]">
                {paidSeparately.map((item) => (
                  <li key={item} className="py-2.5">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Financial policy */}
        <div className="mt-16">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">{locale === 'ar' ? 'السياسة المالية' : 'Financial policy'}</span>
            <h2 className="type-title">
              {locale === 'ar' ? 'سياسة مالية واضحة.' : 'A clear financial policy.'}
            </h2>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-8 border-t border-dotted border-[#1B4332]/25 pt-8 sm:grid-cols-3 sm:gap-0">
            {policy.map((item, idx) => (
              <li
                key={item.titleEn}
                className={`${idx > 0 ? 'sm:border-s sm:border-dotted sm:border-[#1B4332]/25 sm:ps-6' : ''} ${idx < 2 ? 'sm:pe-6' : ''}`}
              >
                <h3 className="type-h4">{isRtl ? item.titleAr : item.titleEn}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5C52]">
                  {isRtl ? item.descAr : item.descEn}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* One action */}
        <div className="mt-16 max-w-3xl space-y-5 border-t border-dotted border-[#1B4332]/25 pt-10">
          <h2 className="type-title">
            {locale === 'ar' ? 'اطلب باقة مخصصة.' : 'Request a custom care package.'}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#4A5C52]">
            {locale === 'ar'
              ? 'أخبرنا بمن يسافر معك وسنرتب السكن والعلاج حسب رغبتك.'
              : 'Tell us who is travelling with you and we will arrange the stay and treatment around it.'}
          </p>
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
