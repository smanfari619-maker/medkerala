import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { BLOG_POSTS } from '@/lib/data';
import { Metadata } from 'next';
import { getBreadcrumbSchema } from '@/lib/schemas';
import BlogListClient from '@/components/blog/BlogListClient';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/blog',
    title: isAr ? 'المدونة الطبية ودليل التعافي | علاج في كيرلا' : 'Medical Blog & Recovery Guides | TreatInKerala',
    description: isAr
      ? 'مقالات طبية متخصصة، وأدلة المكملات الغذائية بعد الجراحة، ومقارنات التكاليف والتعافي في كيرلا.'
      : 'Explore healthcare guides, post-surgery recovery supplements, medical tourism cost comparisons, and wellness articles written by our medical coordinators in Kerala.',
  });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'المدونة' : 'Blog', url: `https://www.treatinkerala.com/${locale}/blog` }
  ]);

  // Keep the client-side guide finder lean: full article markdown belongs only
  // on the individual article route, not in the listing page's RSC payload.
  const guideCards = BLOG_POSTS.map(({ slug, title, titleAr, excerpt, excerptAr, date, category, categoryAr, readTime, image }) => ({
    slug, title, titleAr, excerpt, excerptAr, date, category, categoryAr, readTime, image,
  }));

  return (
    <div className="min-h-screen bg-[#FAF7F2] page-top pb-16 lg:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="container-site">
        <div className="mb-9 flex flex-col gap-5 sm:mb-11 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="max-w-3xl">
            <div className="eyebrow mb-4">
              <span className="h-px w-6 bg-[#B98745]" aria-hidden="true" />
              <span>{locale === 'ar' ? 'مكتبة المرضى' : 'The patient library'}</span>
            </div>
            <h1 className="type-hero">
              {locale === 'ar' ? 'دليل السياحة العلاجية والتعافي في كيرلا' : 'Clear guidance for your care journey'}
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base lg:pb-1">
            {locale === 'ar'
              ? 'مقالات طبية متخصصة، وأدلة التعافي، ومقارنات التكاليف وإرشادات السفر لمساعدتك على التخطيط بثقة.'
              : 'Practical guides to treatment, recovery, costs and travel—so you and your family can plan with confidence.'}
          </p>
        </div>

        {/* Interactive Client Listing with Category Filter */}
        <BlogListClient locale={locale} posts={guideCards} />
      </div>
    </div>
  );
}

