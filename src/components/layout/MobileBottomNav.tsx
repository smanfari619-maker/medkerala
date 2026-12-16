'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import {
  Home, Stethoscope, Calculator, MessageCircle, MoreHorizontal,
  Leaf, Package, Building2, HelpCircle, ShieldAlert, X, PhoneCall, BookOpen,
  Globe, Sparkles, Send, FileText
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import QuickInquiryModal from './QuickInquiryModal';

export default function MobileBottomNav() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const isRtl = locale === 'ar';
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useEffect(() => {
    const handleOpenInquiry = () => setInquiryOpen(true);
    window.addEventListener('open-quick-inquiry', handleOpenInquiry);
    return () => window.removeEventListener('open-quick-inquiry', handleOpenInquiry);
  }, []);

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'ar' : 'en';
    router.replace(pathname, { locale: nextLocale });
    setDrawerOpen(false);
  };

  const activeLink = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
    isRtl
      ? 'مرحباً علاج في كيرلا، أود الاستفسار عن العلاج الطبي في كيرلا.'
      : 'Hello TreatInKerala, I would like to inquire about medical treatment in Kerala.'
  )}`;

  // Secondary items for bottom sheet
  const secondaryItems = [
    { href: '/ayurveda', label: t('ayurveda'), icon: Leaf, highlight: true },
    { href: '/packages', label: t('packages'), icon: Package },
    { href: '/hospitals', label: t('hospitals'), icon: Building2 },
    { href: '/services', label: t('services'), icon: FileText },
    { href: '/why-kerala', label: t('whyKerala'), icon: ShieldAlert },
    { href: '/blog', label: t('blog'), icon: BookOpen },
    { href: '/faq', label: t('faq'), icon: HelpCircle },
    { href: '/contact', label: t('contact'), icon: PhoneCall },
    { href: '#', label: isRtl ? 'المساعد الذكي (Maya AI)' : 'AI Assistant Maya', icon: Sparkles, isAiChat: true },
  ];

  return (
    <>
      {/* Floating Glassmorphic Dock */}
      <div className="pointer-events-none fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md pb-[env(safe-area-inset-bottom,0px)] sm:bottom-4 md:hidden">
        <nav
          className="pointer-events-auto bg-[#FAF7F2] border border-[#1B4332]/10 ring-1 ring-black/[0.04] rounded-[14px] p-1 flex items-center justify-between gap-0.5 transition-all duration-300"
          dir={isRtl ? 'rtl' : 'ltr'}
          aria-label="Mobile Navigation"
        >
          {/* Home */}
          <Link
            href="/"
            className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-[10px] transition-all duration-200 tap-active ${
              activeLink('/')
                ? 'bg-[#1B4332]/10 text-[#1B4332] font-bold shadow-2xs'
                : 'text-[#5D6B64] hover:text-[#1B4332]'
            }`}
          >
            <Home className={`h-4.5 w-4.5 transition-transform ${activeLink('/') ? 'scale-110 text-[#1B4332]' : ''}`} />
            <span className="text-[11px] tracking-tight mt-0.5 leading-tight">{t('home')}</span>
          </Link>

          {/* Treatments */}
          <Link
            href="/treatments"
            className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-[10px] transition-all duration-200 tap-active ${
              activeLink('/treatments')
                ? 'bg-[#1B4332]/10 text-[#1B4332] font-bold shadow-2xs'
                : 'text-[#5D6B64] hover:text-[#1B4332]'
            }`}
          >
            <Stethoscope className={`h-4.5 w-4.5 transition-transform ${activeLink('/treatments') ? 'scale-110 text-[#1B4332]' : ''}`} />
            <span className="text-[11px] tracking-tight mt-0.5 leading-tight">{t('treatments')}</span>
          </Link>

          {/* Center Compact Luxury Concierge Consultation */}
          <button
            type="button"
            onClick={() => setInquiryOpen(true)}
            className="flex-1 flex flex-col items-center justify-center py-1.5 rounded-[10px] bg-[#1B4332] text-white ring-1 ring-white/60 transition-all duration-200 tap-active group hover:brightness-105 cursor-pointer relative"
            aria-label="Open Quick Medical Inquiry"
          >
            <div className="relative">
              <MessageCircle className="h-4.5 w-4.5 text-[#BAD7B0] group-hover:scale-110 transition-transform duration-200" />
            </div>
            <span className="text-[11px] font-bold tracking-tight mt-0.5 leading-tight text-white whitespace-nowrap">
              {isRtl ? 'استشارة' : 'Inquire'}
            </span>
          </button>

          {/* Get Estimate */}
          <Link
            href="/get-estimate"
            className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-[10px] transition-all duration-200 tap-active ${
              activeLink('/get-estimate')
                ? 'bg-[#1B4332]/10 text-[#1B4332] font-bold shadow-2xs'
                : 'text-[#5D6B64] hover:text-[#1B4332]'
            }`}
          >
            <Calculator className={`h-4.5 w-4.5 transition-transform ${activeLink('/get-estimate') ? 'scale-110 text-[#1B4332]' : ''}`} />
            <span className="text-[11px] tracking-tight mt-0.5 leading-tight">{isRtl ? 'تسعيرة' : 'Estimate'}</span>
          </Link>

          {/* More menu trigger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-[10px] transition-all duration-200 tap-active text-[#5D6B64] hover:text-[#1B4332] cursor-pointer ${
              drawerOpen ? 'bg-[#1B4332]/10 text-[#1B4332] font-bold' : ''
            }`}
            aria-label="More navigation links"
          >
            <MoreHorizontal className="h-4.5 w-4.5" />
            <span className="text-[11px] tracking-tight mt-0.5 leading-tight">{isRtl ? 'المزيد' : 'More'}</span>
          </button>
        </nav>
      </div>

      {/* Luxury Drawer Bottom Sheet */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[65] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#1A1A2E]/50 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Bottom Card */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-[#FAF7F2] rounded-t-[18px] border-t border-[#1B4332]/8 max-h-[85dvh] space-y-4 overflow-y-auto p-6 pb-[calc(3rem+env(safe-area-inset-bottom,16px))] sm:p-6 scroll-momentum animate-sheet-up"
          >
            {/* Grabber line */}
            <div className="w-12 h-1 bg-[#D4A96A]/40 rounded-full mx-auto" />

            {/* Header & Quick Language Toggle */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
<div className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F]" />
                <h3 className="text-base font-bold font-display text-[#1B4332]">
                  {isRtl ? 'دليل علاج في كيرلا' : 'TreatInKerala Directory'}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleLocale}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-white border border-[#1B4332]/8 text-xs font-semibold text-[#1B4332] shadow-2xs tap-active cursor-pointer"
                >
                  <Globe className="h-3.5 w-3.5 text-[#D4A96A]" />
                  <span>{isRtl ? 'English' : 'العربية'}</span>
                </button>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-[10px] bg-black/5 text-[#4A4A6A] hover:bg-black/10 active:scale-95 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quick WhatsApp Action Banner */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4.5 rounded-[14px] bg-[#1B4332] text-white  tap-active ring-1 ring-white/20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#25D366] text-white flex items-center justify-center shadow-xs">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="text-start">
                  <p className="text-xs font-bold">{isRtl ? 'تواصل عبر واتساب مباشرة' : 'Direct WhatsApp Concierge'}</p>
                  <p className="text-[10px] text-[#BAD7B0] font-light">{isRtl ? 'رد فوري واستشارة مجانية' : 'Instant response & free quotes'}</p>
                </div>
              </div>
              <Send className="h-4 w-4 text-[#BAD7B0] rtl:rotate-180" />
            </a>

            {/* Grid of menu items */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {secondaryItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeLink(item.href);

                if (item.isAiChat) {
                  return (
                    <button
                      key="ai-chat"
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        window.dispatchEvent(new CustomEvent('open-ai-chat'));
                      }}
                      className="flex items-center gap-2.5 p-4 rounded-xl border text-xs font-medium tap-active transition-all bg-emerald-50/50 border-[#2D6A4F]/30 text-[#1B4332] shadow-2xs hover:bg-emerald-50 text-start cursor-pointer"
                    >
                      <span className="p-2 rounded-lg shrink-0 bg-[#2D6A4F] text-white">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <span className="truncate font-semibold">{item.label}</span>
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium tap-active transition-all ${
                      isActive
                        ? 'bg-[#2D6A4F]/10 border-[#2D6A4F]/30 text-[#1B4332] font-semibold'
                        : 'bg-white border-[#1B4332]/8 text-[#1A1A2E] hover:bg-slate-50 shadow-2xs'
                    }`}
                  >
                    <span className={`p-2 rounded-lg shrink-0 ${isActive ? 'bg-[#2D6A4F] text-white' : 'bg-[#FAF7F2] text-[#2D6A4F] border border-[#1B4332]/8'}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Regional Hubs Quick Access */}
            <div className="pt-2">
              <span className="eyebrow eyebrow-light mb-2">
                {isRtl ? 'المراكز الطبية الإقليمية' : 'Regional Medical Hubs'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { href: '/hospitals/kochi', nameEn: 'Kochi', nameAr: 'كوتشين', subEn: 'Transplants', subAr: 'زراعة الأعضاء' },
                  { href: '/hospitals/calicut', nameEn: 'Calicut', nameAr: 'كوزيكود', subEn: 'Cardiac & Spine', subAr: 'القلب والأعصاب' },
                  { href: '/hospitals/kottakkal', nameEn: 'Kottakkal', nameAr: 'كوتاكال', subEn: 'Ayurveda AVS', subAr: 'أيورفيدا كوتاكال' },
                ].map((hub) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    onClick={() => setDrawerOpen(false)}
                    className="p-2.5 rounded-xl bg-white border border-[#1B4332]/8 hover:border-primary-green/40 shadow-2xs text-center flex flex-col items-center justify-center transition-all tap-active"
                  >
                    <span className="text-xs font-bold text-[#1B4332]">{isRtl ? hub.nameAr : hub.nameEn}</span>
                    <span className="text-[9px] text-[#4A5C52] leading-tight mt-0.5">{isRtl ? hub.subAr : hub.subEn}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick 4-Field Inquiry Modal */}
      <QuickInquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />

    </>
  );
}

