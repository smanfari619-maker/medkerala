import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { Metadata } from 'next';
import HospitalsClient from './HospitalsClient';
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
    path: '/hospitals',
    title: isAr
      ? 'دليل مستشفيات كيرلا الشريكة | التخصصات والاعتمادات'
      : 'Hospitals in Kerala: JCI & NABH Partner Directory',
    description: isAr
      ? 'تعرّف على المستشفيات ومراكز الأيورفيدا الشريكة في كيرلا حسب المدينة والتخصص، واطّلع على الاعتمادات المدرجة لكل منشأة قبل طلب تقدير للرعاية.'
      : 'Compare partner hospitals and Ayurveda centres across Kerala by city and specialty. Review each facility’s listed accreditation status, then request a care estimate.',
  });
}

export default async function HospitalsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'المستشفيات' : 'Hospitals', url: `https://www.treatinkerala.com/${locale}/hospitals` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <HospitalsClient />
    </>
  );
}
