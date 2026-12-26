'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import { Search, X, ArrowRight, MessageCircle, MessageSquare, Globe, ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

interface SearchResultItem {
  kind: string;
  href: string;
  label: string;
  meta: string;
}

// Transparent header over the homepage film; solid cream once scrolled.
// Wide screens get three grouped dropdowns, narrow screens the MENU overlay
// with the same groups as accordions.
export default function Header() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const isRtl = locale === 'ar';

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openNav, setOpenNav] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleNavMouseEnter = (key: string) => {
    clearHoverTimer();
    setOpenNav(key);
  };

  const handleNavMouseLeave = () => {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      setOpenNav(null);
    }, 140);
  };

  useEffect(() => {
    return () => clearHoverTimer();
  }, []);

  const isHome = pathname === '/';
  const onVideo = isHome && !scrolled;

  const activeLink = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape closes the overlays, and the page behind them does not scroll.
  useEffect(() => {
    const isOpen = menuOpen || searchOpen;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen, searchOpen]);

  // The top dropdown closes on Escape or a click elsewhere.
  useEffect(() => {
    if (!openNav) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenNav(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenNav(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [openNav]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const closeOverlays = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  const navGroups = [
    {
      key: 'care',
      labelEn: 'Care',
      labelAr: 'الرعاية',
      links: [
        { href: '/treatments', label: t('treatments') },
        { href: '/ayurveda', label: t('ayurveda') },
        { href: '/hospitals', label: t('hospitals') },
        { href: '/services', label: t('services') },
      ],
    },
    {
      key: 'plan',
      labelEn: 'Plan',
      labelAr: 'التخطيط',
      links: [
        { href: '/get-estimate', label: isRtl ? 'تقدير التكلفة' : 'Cost Estimate' },
        { href: '/packages', label: t('packages') },
        { href: '/kerala-experience', label: isRtl ? 'جولات كيرلا' : 'Kerala Tours' },
        { href: '/why-kerala', label: t('whyKerala') },
        { href: '/patient-stories', label: t('stories') },
      ],
    },
    {
      key: 'read',
      labelEn: 'Read',
      labelAr: 'اقرأ',
      links: [
        { href: '/blog', label: t('blog') },
        { href: '/faq', label: t('faq') },
        { href: '/about', label: t('about') },
        { href: '/contact', label: t('contact') },
      ],
    },
  ];

  useEffect(() => {
    const q = query.trim();
    if (!searchOpen || !q) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?locale=${encodeURIComponent(locale)}&q=${encodeURIComponent(q)}`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = await res.json();
        setResults(Array.isArray(data.results) ? data.results : []);
      } catch {
        // Ignore aborted requests when the user keeps typing
      }
    }, 120);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, locale, searchOpen]);

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'ar' : 'en';
    closeOverlays();
    setOpenNav(null);
    router.replace(pathname, { locale: nextLocale });
  };

  const labelClass = `inline-flex h-6 items-center text-[11px] font-semibold uppercase leading-none tracking-[0.2em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
    onVideo
      ? 'text-white hover:text-white/70 focus-visible:outline-white'
      : 'text-[#1B4332] hover:text-[#2D6A4F] focus-visible:outline-[#2D6A4F]'
  }`;

  const activeRowClass = `font-semibold text-[#1B4332] underline decoration-[#8C6D37] decoration-1 underline-offset-[6px]`;
  const idleRowClass = 'text-[#1B4332]/65 hover:text-[#1B4332]';

  return (
    <>
      <header
        className={`inset-x-0 top-0 z-50 ${
          scrolled
            ? 'fixed border-b border-[#1B4332]/8 bg-[#FAF7F2] py-1.5 sm:py-3'
            : 'absolute bg-transparent py-2 sm:py-5'
        }`}
      >
        <div className="container-site flex items-center justify-between gap-4">
          {/* Narrow: MENU · Wide: three grouped dropdowns */}
          <div ref={navRef} className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className={`${labelClass} -ms-2 min-h-11 min-w-11 px-2 max-lg:text-[13px] lg:hidden`}
            >
              {isRtl ? 'القائمة' : 'Menu'}
            </button>

            <nav aria-label={isRtl ? 'روابط الموقع' : 'Site'} className="hidden items-center gap-6 lg:flex">
              {navGroups.map((group) => {
                const isOpen = openNav === group.key;
                const groupActive = group.links.some((l) => activeLink(l.href));
                return (
                  <div
                    key={group.key}
                    className="relative"
                    onMouseEnter={() => handleNavMouseEnter(group.key)}
                    onMouseLeave={handleNavMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        clearHoverTimer();
                        setOpenNav(isOpen ? null : group.key);
                      }}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className={`${labelClass} gap-1.5 ${
                        groupActive
                          ? `underline decoration-1 underline-offset-[6px] ${onVideo ? 'decoration-white/70' : 'decoration-[#8C6D37]'}`
                          : ''
                      }`}
                    >
                      <span>{isRtl ? group.labelAr : group.labelEn}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3 w-3 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <div
                      aria-hidden={!isOpen}
                      className={`absolute start-0 top-full z-50 pt-3 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
                        isOpen
                          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                          : 'pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0'
                      }`}
                    >
                      <div className="w-60 border border-[#1B4332]/15 bg-[#FAF7F2]/95 p-2 text-[#1B4332] shadow-[0_18px_40px_-12px_rgba(27,67,50,0.18)] backdrop-blur-md">
                        {group.links.map((link, idx) => {
                          const active = activeLink(link.href);
                          return (
                            <Link
                              key={link.href}
                              href={link.href}
                              tabIndex={isOpen ? 0 : -1}
                              onClick={() => {
                                clearHoverTimer();
                                setOpenNav(null);
                              }}
                              aria-current={active ? 'page' : undefined}
                              style={{ transitionDelay: isOpen ? `${idx * 25}ms` : '0ms' }}
                              className={`group/item flex items-center justify-between px-2.5 py-2 text-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1B4332]/[0.05] ${
                                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
                              } ${active ? activeRowClass : idleRowClass}`}
                            >
                              <span className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:translate-x-1 rtl:group-hover/item:-translate-x-1">
                                {link.label}
                              </span>
                              <ArrowRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 text-[#8C6D37] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:translate-x-0 group-hover/item:opacity-100 rtl:rotate-180 rtl:translate-x-1"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Wordmark */}
          <Link
            href="/"
            aria-label={isRtl ? 'الصفحة الرئيسية لعلاج في كيرلا' : 'TreatInKerala homepage'}
            onClick={() => setOpenNav(null)}
            className="absolute left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center"
          >
            <img
              src="/images/logo.svg"
              alt="TreatInKerala"
              width={481}
              height={58}
              className={`h-4 w-auto object-contain sm:h-[18px] ${onVideo ? 'brightness-0 invert' : ''}`}
            />
          </Link>

          {/* LANGUAGE + ENQUIRE */}
          <div className="flex items-center justify-end gap-5 sm:gap-7">
            <button
              type="button"
              onClick={toggleLocale}
              className={`${labelClass} max-sm:-me-2 max-lg:min-h-11 max-lg:min-w-11 max-lg:px-2 ${
                isRtl ? 'max-lg:text-[13px]' : 'max-lg:text-[15px]'
              }`}
            >
              {isRtl ? 'English' : 'العربية'}
            </button>

            <Link
              href="/contact"
              onClick={() => setOpenNav(null)}
              className={`${labelClass} max-sm:hidden max-lg:-me-2 max-lg:min-h-11 max-lg:px-2 underline decoration-current/40 underline-offset-[6px] hover:decoration-current`}
            >
              {isRtl ? 'استفسر' : 'Enquire'}
            </Link>
          </div>
        </div>
      </header>

      {/* ── MENU OVERLAY: Home + three grouped accordions + still ─────────── */}
      {menuOpen && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={isRtl ? 'القائمة' : 'Menu'}
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#FAF7F2] text-[#1B4332]"
        >
          <div className="container-site flex min-h-full flex-col pb-6 pt-4">
            <div className="relative flex items-center justify-center">
              <img
                src="/images/logo.svg"
                alt="TreatInKerala"
                width={481}
                height={58}
                className="h-4 w-auto object-contain sm:h-[18px]"
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={isRtl ? 'إغلاق القائمة' : 'Close menu'}
                className="absolute end-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#1B4332] transition-colors hover:bg-[#1B4332]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid flex-1 grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-16">
              <nav
                aria-label={isRtl ? 'روابط الموقع' : 'Site links'}
                className="flex flex-col border-t border-[#1B4332]/10 lg:col-span-7"
              >
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === '/' ? 'page' : undefined}
                  className={`flex items-baseline border-b border-[#1B4332]/10 py-3 font-display text-[1.75rem] leading-tight tracking-[-0.01em] transition-colors sm:text-[2rem] ${
                    pathname === '/' ? activeRowClass : idleRowClass
                  }`}
                >
                  {t('home')}
                </Link>

                {navGroups.map((group) => {
                  const groupActive = group.links.some((l) => activeLink(l.href));
                  return (
                    <details
                      key={group.key}
                      open={groupActive}
                      className="group border-b border-[#1B4332]/10"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F] [&::-webkit-details-marker]:hidden">
                        <span className="font-display text-[1.75rem] leading-tight tracking-[-0.01em] text-[#1B4332] sm:text-[2rem]">
                          {isRtl ? group.labelAr : group.labelEn}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-[#8C6D37] transition-transform group-open:rotate-180"
                        />
                      </summary>

                      <div className="flex flex-col pb-3">
                        {group.links.map((link) => {
                          const active = activeLink(link.href);
                          return (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setMenuOpen(false)}
                              aria-current={active ? 'page' : undefined}
                              className={`py-2 text-[1.125rem] leading-snug tracking-[-0.01em] transition-colors ${
                                active ? activeRowClass : idleRowClass
                              }`}
                            >
                              {link.label}
                            </Link>
                          );
                        })}
                      </div>
                    </details>
                  );
                })}
              </nav>

              {/* A still from the hero film as the quiet right column */}
              <div className="hidden lg:col-span-5 lg:block">
                <div className="sticky top-6 h-[calc(100dvh-11rem)] max-h-[36rem] overflow-hidden rounded-2xl">
                  <img
                    src="/images/caring_doctor_patient_hero.png"
                    alt=""
                    aria-hidden="true"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-[#1B4332]/10 pt-4 text-[13px] text-[#3D4A43] sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:pt-5 sm:text-sm">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                dir="ltr"
                className="transition-colors hover:text-[#1B4332]"
              >
                {SITE_CONFIG.phone}
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1B4332]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#1B4332]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>{isRtl ? 'بحث' : 'Search'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.dispatchEvent(new CustomEvent('open-ai-chat'));
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#1B4332] max-sm:hidden"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>{isRtl ? 'تحدث مع مايا' : 'Chat with Maya'}</span>
              </button>
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#1B4332]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{isRtl ? 'English' : 'العربية'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── SEARCH OVERLAY ────────────────────────────────────────────────── */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isRtl ? 'البحث' : 'Search'}
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#FAF7F2]"
        >
          <div className="container-site py-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow">{isRtl ? 'ابحث في الموقع' : 'Search TreatInKerala'}</span>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setQuery('');
                }}
                aria-label={isRtl ? 'إغلاق البحث' : 'Close search'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#1B4332] transition-colors hover:bg-[#1B4332]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                if (results[0]) router.push(results[0].href);
              }}
              className="mt-8"
            >
              <label htmlFor="site-search" className="sr-only">
                {isRtl ? 'ابحث عن علاج أو دليل' : 'Search treatments and guides'}
              </label>
              <div className="flex items-center gap-4 border-b border-[#1B4332]/20 pb-3 focus-within:border-[#1B4332]">
                <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-[#5D6B64]" />
                <input
                  id="site-search"
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isRtl
                      ? 'ابحث عن علاج أو تخصص أو دليل'
                      : 'Search a treatment, speciality or guide'
                  }
                  className="w-full border-0 bg-transparent py-2 text-xl text-[#1B4332] placeholder-[#5D6B64] focus:outline-none focus:ring-0 sm:text-2xl"
                />
              </div>
            </form>

            {query.trim() && (
              <div className="mt-8 divide-y divide-[#1B4332]/10 border-t border-[#1B4332]/10">
                {results.length > 0 ? (
                  results.map((item) => (
                    <Link
                      key={`${item.kind}-${item.href}`}
                      href={item.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery('');
                      }}
                      className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-white"
                    >
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6D37]">
                          {item.kind}
                        </span>
                        <span className="mt-1 block truncate font-display text-xl text-[#1B4332] underline-offset-4 group-hover:underline sm:text-2xl">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-sm text-[#5D6B64]">{item.meta}</span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[#5D6B64] ${isRtl ? 'rotate-180' : ''}`}
                      />
                    </Link>
                  ))
                ) : (
                  <p className="py-8 text-base text-[#3D4A43]">
                    {isRtl
                      ? 'لا توجد نتائج. جرّب كلمة أخرى مثل «القلب» أو «الأيورفيدا».'
                      : 'No matches. Try another word, such as “cardiac” or “Ayurveda”.'}
                  </p>
                )}
              </div>
            )}

            {!query.trim() && (
              <p className="mt-8 max-w-xl text-base leading-relaxed text-[#3D4A43]">
                {isRtl
                  ? 'ابحث بين العلاجات والأدلة، مثل «القلب»، «الأسنان»، «أطفال الأنابيب» أو «تأشيرة».'
                  : 'Search treatments and guides — for example “cardiac”, “dental”, “IVF” or “visa”.'}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
