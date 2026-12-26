import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { Metadata } from 'next';
import GetEstimateClient from './GetEstimateClient';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';

  return buildPageMetadata({
    locale,
    path: '/get-estimate',
    title: isAr
      ? 'اطلب تقدير تكلفة العلاج | علاج في كيرلا'
      : 'Request a Medical Treatment Estimate | TreatInKerala',
    description: isAr
      ? 'اطلب تقدير تكلفة مخصص للعلاج الطبي والسفر من أفضل مستشفيات كيرلا المعتمدة، مع فوترة مباشرة للمستشفى ورسوم تنسيق واضحة مسبقاً.'
      : 'Request a personalized medical treatment and travel cost estimate from JCI and NABH accredited hospitals in Kerala. Direct hospital billing with upfront concierge pricing.',
  });
}

export default async function GetEstimatePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GetEstimateClient />;
}
