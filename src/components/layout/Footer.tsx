import React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

export default function Footer() {
  const t = useTranslations('Footer');
  const tNav = useTranslations('Nav');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const groups = [
    {
      title: tNav('treatments'),
      links: [
        { href: '/treatments/cardiac', label: isRtl ? 'جراحة القلب' : 'Cardiac Bypass Surgery' },
        { href: '/treatments/orthopaedics', label: isRtl ? 'استبدال المفاصل' : 'Joint & Hip Replacement' },
        { href: '/treatments/dental', label: isRtl ? 'زراعة الأسنان' : 'Dental Implants' },
        { href: '/ayurveda', label: isRtl ? 'الأيورفيدا' : 'Ayurveda & Panchakarma' },
        { href: '/treatments/fertility', label: isRtl ? 'أطفال الأنابيب' : 'IVF & Fertility' },
      ],
    },
    {
      title: isRtl ? 'المريض الدولي' : 'International patients',
      links: [
        { href: '/patients/oman', label: isRtl ? 'سلطنة عُمان' : 'Oman' },
        { href: '/patients/saudi-arabia', label: isRtl ? 'السعودية' : 'Saudi Arabia' },
        { href: '/patients/uae', label: isRtl ? 'الإمارات' : 'UAE' },
        { href: '/patients/kuwait', label: isRtl ? 'الكويت' : 'Kuwait' },
        { href: '/patients/qatar', label: isRtl ? 'قطر' : 'Qatar' },
        { href: '/patients/maldives', label: isRtl ? 'المالديف' : 'Maldives' },
      ],
    },
    {
      title: isRtl ? 'استكشف' : 'Explore',
      links: [
        { href: '/get-estimate', label: isRtl ? 'تقدير التكلفة' : 'Cost Estimate' },
        { href: '/kerala-experience', label: isRtl ? 'جولات كيرلا' : 'Kerala Tours' },
        { href: '/hospitals', label: tNav('hospitals') },
        { href: '/services', label: tNav('services') },
        { href: '/why-kerala', label: tNav('whyKerala') },
        { href: '/patient-stories', label: isRtl ? 'المستشفيات الشريكة' : 'Partner Hospitals' },
        { href: '/blog', label: tNav('blog') },
        { href: '/faq', label: tNav('faq') },
        { href: '/about', label: tNav('about') },
        { href: '/contact', label: tNav('contact') },
      ],
    },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#0B1A13] pt-14 pb-[calc(5rem+env(safe-area-inset-bottom))] text-slate-300 md:pb-16">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
          <div className="max-w-sm space-y-4">
            <Link href="/" aria-label="TreatInKerala homepage">
              <img
                src="/images/logo.svg"
                alt="TreatInKerala"
                width={481}
                height={58}
                className="h-5 w-auto object-contain brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">{t('tagline')}</p>
            <address className="space-y-2 text-sm not-italic text-slate-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isRtl ? SITE_CONFIG.officeAddressAr : SITE_CONFIG.officeAddressEn}</span>
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span dir="ltr">{SITE_CONFIG.phone}</span>
              </a>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-8 text-sm sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title} className="space-y-3">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4A96A]">
                  {group.title}
                </h2>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-slate-400 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} TreatInKerala. {t('rights')}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t('privacy')}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {t('terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
