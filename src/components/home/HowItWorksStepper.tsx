'use client';

import React from 'react';
import { useLocale } from 'next-intl';
import ContactCta from '@/components/common/ContactCta';

export default function HowItWorksStepper() {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const steps = [
    {
      step: '01',
      titleEn: 'Send Your Medical Reports',
      titleAr: 'أرسل تقاريرك الطبية',
      descEn:
        'Share your details via our enquiry form or send scans on WhatsApp so we can coordinate with partner hospital specialists.',
      descAr:
        'شارك تفاصيلك عبر النموذج أو أرسل صور الأشعة عبر واتساب لننسق مع أطباء المستشفيات الشريكة.',
    },
    {
      step: '02',
      titleEn: 'Receive Direct Hospital Plan',
      titleAr: 'احصل على خطة علاجية مباشرة',
      descEn:
        'Get an itemised quote on hospital letterhead and pay the hospital directly.',
      descAr:
        'احصل على عرض سعر مفصّل من المستشفى وتدفع له مباشرة.',
    },
    {
      step: '03',
      titleEn: 'Arrive with Personal Care',
      titleAr: 'الوصول برعاية مخصصة وشاملة',
      descEn:
        'Your coordinator meets you at the airport and stays with you through admission and recovery.',
      descAr:
        'يستقبلك منسقك في المطار ويبقى معك خلال الدخول والتعافي.',
    },
  ];

  return (
    <section className="section-y bg-[#FAF7F2] border-b border-dotted border-[#1B4332]/25">
      <div className="container-site">
        
        {/* Heading + one action */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="type-title max-w-xl">
            {isRtl ? 'رحلتك في ٣ خطوات.' : 'Your journey in 3 steps.'}
          </h2>
          <ContactCta
            locale={locale}
            topic="How It Works: Request Hospital Plan"
            waMessage={isRtl
              ? 'مرحباً، أود استشارة منسق طبي ومشاركة تقاريري.'
              : 'Hello, I have my medical reports and would like a doctor review.'}
          />
        </div>

        {/* 3 steps — quiet text columns, hairlines only */}
        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((item) => (
            <li
              key={item.step}
              className="border-t border-dotted border-[#1B4332]/25 pt-5"
            >
              <span className="font-display text-2xl font-light text-[#8C6D37] block">
                {item.step}
              </span>

              <h3 className="type-h4 mt-3">
                {isRtl ? item.titleAr : item.titleEn}
              </h3>

              <p className="mt-2 text-sm text-[#4A5C52] leading-relaxed">
                {isRtl ? item.descAr : item.descEn}
              </p>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
