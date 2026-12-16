import React from 'react';
import { Metadata } from 'next';
import ContactClient from './ContactClient';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';

  return buildPageMetadata({
    locale,
    path: '/contact',
    title: isAr
      ? 'اتصل بنا | ابدأ رحلتك العلاجية في كيرلا'
      : 'Contact TreatInKerala | Free Medical Coordination',
    description: isAr
      ? 'تواصل مع سلمان أبو وفريق التنسيق الطبي لعلاج في كيرلا. أرسل استفساراتك حول تكاليف الجراحة، خطابات التأشيرة والاستقبال المجاني من المطار.'
      : 'Get in touch with our team of personal care coordinators. Ask any questions about treatment costs, e-Medical visa letters, or Calicut airport arrivals.',
  });
}

export default async function ContactPage() {
  return <ContactClient />;
}
