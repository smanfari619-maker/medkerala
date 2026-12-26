import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { Metadata } from 'next';
import { FAQ_ITEMS } from './faqData';
import FAQClient from './FAQClient';
import { getBreadcrumbSchema, getFAQSchema } from '@/lib/schemas';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';

  return buildPageMetadata({
    locale,
    path: '/faq',
    title: isAr
      ? 'الأسئلة الشائعة للسياحة العلاجية في كيرلا | علاج في كيرلا'
      : 'Kerala Medical Tourism FAQ | TreatInKerala',
    description: isAr
      ? 'إجابات شاملة ومفصلة حول تكاليف جراحات الركبة والقلب في كيرلا، حجز كوتاكال آريا فايديا شالا، التأشيرة الطبية الإلكترونية، والمترجمين العرب المرافقين.'
      : 'Authoritative answers to patient questions on Kerala medical travel: robotic knee & cardiac surgery costs, hospital accreditations (JCI/NABH), Kottakkal Arya Vaidya Sala admissions, e-medical visas, and Arabic concierge support.',
  });
}

export default async function FAQPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  // Build JSON-LD FAQ Schema for Google and AI Answer Engines (AEO)
  const schemaFaqs = FAQ_ITEMS.map((item) => ({
    q: isRtl ? item.qAr : item.qEn,
    a: isRtl ? item.aAr : item.aEn,
  }));

  const faqSchema = getFAQSchema(schemaFaqs);

  // Build Breadcrumb Schema
  const breadcrumbSchema = getBreadcrumbSchema([
    {
      name: isRtl ? 'الرئيسية' : 'Home',
      url: `https://www.treatinkerala.com/${locale}`,
    },
    {
      name: isRtl ? 'الأسئلة الشائعة' : 'FAQ',
      url: `https://www.treatinkerala.com/${locale}/faq`,
    },
  ]);

  return (
    <>
      {/* ── JSON-LD Structured Data for AEO & Featured Snippets ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <FAQClient locale={locale} items={FAQ_ITEMS} />
    </>
  );
}
