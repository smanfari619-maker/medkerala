import React from 'react';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GlobalWhatsAppTracker from '@/components/common/GlobalWhatsAppTracker';
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from 'next/font/google';
import dynamic from 'next/dynamic';
import '../globals.css';

const DeferredLiveChatWidget = dynamic(() => import('@/components/chat/DeferredLiveChatWidget'));
import { getMedicalOrganizationSchema, getLocalBusinessSchema } from '@/lib/schemas';
import type { Viewport } from 'next';

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plex-sans',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal'],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  display: 'swap',
  preload: false,
  variable: '--font-plex-arabic',
  weight: ['400', '500', '600', '700'],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// `viewport-fit: cover` is what makes the safe-area insets non-zero: without it
// `env(safe-area-inset-*)` resolves to 0 in the mobile dock, the chat composer
// and the footer, and their controls sit in the home-indicator zone.
export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F2' },
    { media: '(prefers-color-scheme: dark)', color: '#1B4332' },
  ],
};

export async function generateMetadata({ params }: Omit<Props, 'children'>) {
  const { locale } = await params;
  
  const title = locale === 'ar'
    ? 'العلاج في كيرلا | مستشفيات JCI معتمدة والتكاليف'
    : 'Treatment in Kerala | JCI Hospitals & Costs | TreatInKerala';

  const description = locale === 'ar'
    ? 'تربط علاج في كيرلا (TreatInKerala) المرضى الدوليين بأفضل المستشفيات المعتمدة ومراكز الأيورفيدا في كيرلا. خدمات متكاملة للعلاج في كيرلا: تأشيرات، استقبال، وتنسيق العلاج.'
    : 'TreatInKerala connects international patients to Kerala\'s best hospitals, top surgeons, and Ayurveda centres. End-to-end medical treatment in Kerala with visa, travel, and Arabic concierge support.';

  return {
    metadataBase: new URL('https://www.treatinkerala.com'),
    title,
    description,
    verification: {
      google: 'MyqEVZGO-b3Dv7y4yNJRthbl5IeaYJCmlrnpmWsdqAI',
    },
    alternates: {
      canonical: `https://www.treatinkerala.com/${locale}`,
      languages: {
        en: 'https://www.treatinkerala.com/en',
        ar: 'https://www.treatinkerala.com/ar',
        'x-default': 'https://www.treatinkerala.com/en',
      },
    },
    other: {
      'impact-site-verification': 'd28f0a67-f14f-4afc-9573-31765d537d5f',
    },
    openGraph: {
      title,
      description,
      url: 'https://www.treatinkerala.com',
      siteName: 'TreatInKerala',
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://www.treatinkerala.com/images/caring_doctor_patient_hero.png',
          width: 1024,
          height: 1024,
          alt: locale === 'ar' ? 'علاج في كيرلا' : 'TreatInKerala',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://www.treatinkerala.com/images/caring_doctor_patient_hero.png'],
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon.ico',
      apple: '/icon.png',
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale
  if (!routing.locales.includes(locale as typeof routing.locales[number])) {
    notFound();
  }

  // Enable static rendering for all routes under [locale]
  setRequestLocale(locale);

  // Load messages
  const messages = await getMessages({ locale });

  const isRtl = locale === 'ar';
  const medicalSchema = getMedicalOrganizationSchema(locale);
  const localBusinessSchema = getLocalBusinessSchema(locale);

  return (
    <html
      lang={locale}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`${plexSans.variable} ${plexArabic.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="bg-[#FAF7F2] text-[#1B4332] font-sans antialiased flex flex-col min-h-screen">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <GlobalWhatsAppTracker />
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <DeferredLiveChatWidget />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
