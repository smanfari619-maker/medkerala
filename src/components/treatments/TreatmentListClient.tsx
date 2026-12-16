'use client';

import React, { useState, useMemo } from 'react';
import { Link } from '@/i18n/routing';
import { Treatment, TreatmentPackage } from '@/lib/data';
import { Search, X, ChevronDown } from 'lucide-react';

interface Props {
  treatments: Treatment[];
  packages: TreatmentPackage[];
  locale: string;
  learnMoreText: string;
}

export default function TreatmentListClient({ treatments, packages, locale, learnMoreText }: Props) {
  const [activeTab, setActiveTab] = useState<'procedures' | 'packages'>('procedures');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpeciality, setSelectedSpeciality] = useState('All');
  const [currency, setCurrency] = useState<'USD' | 'OMR' | 'SAR' | 'AED'>('USD');

  const isRtl = locale === 'ar';

  const currencyRates: Record<'USD' | 'OMR' | 'SAR' | 'AED', { rate: number; symbolEn: string; symbolAr: string }> = {
    USD: { rate: 1, symbolEn: '$', symbolAr: '$' },
    OMR: { rate: 0.385, symbolEn: 'OMR ', symbolAr: 'ر.ع. ' },
    SAR: { rate: 3.75, symbolEn: 'SAR ', symbolAr: 'ر.س. ' },
    AED: { rate: 3.67, symbolEn: 'AED ', symbolAr: 'د.إ. ' },
  };

  const formatPrice = (usdAmount: number) => {
    const { rate, symbolEn, symbolAr } = currencyRates[currency];
    const converted = Math.round(usdAmount * rate);
    const symbol = isRtl ? symbolAr : symbolEn;
    return `${symbol}${converted.toLocaleString()}`;
  };

  // Speciality categories, built from the treatment data
  const specialities = useMemo(() => {
    const specsSet = new Set(treatments.map((t) => t.speciality));
    const list = Array.from(specsSet).map((specName) => {
      const match = treatments.find((t) => t.speciality === specName);
      return {
        key: specName,
        en: specName,
        ar: match ? match.specialityAr : specName,
      };
    });
    return [{ key: 'All', en: 'All specialities', ar: 'جميع التخصصات' }, ...list];
  }, [treatments]);

  const filteredTreatments = useMemo(() => {
    return treatments.filter((t) => {
      if (selectedSpeciality !== 'All' && t.speciality !== selectedSpeciality) return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        return (
          t.name.toLowerCase().includes(query) ||
          t.nameAr.includes(query) ||
          t.speciality.toLowerCase().includes(query) ||
          t.specialityAr.includes(query)
        );
      }

      return true;
    });
  }, [treatments, selectedSpeciality, searchQuery]);

  const filteredPackages = useMemo(() => {
    if (!searchQuery.trim()) return packages;
    const query = searchQuery.toLowerCase().trim();
    return packages.filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(query) ||
        pkg.nameAr.includes(query) ||
        pkg.descEn.toLowerCase().includes(query) ||
        pkg.descAr.includes(query)
    );
  }, [packages, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSpeciality('All');
  };

  return (
    <div className="space-y-8">
      {/* Listing type + currency */}
      <div className="flex flex-col justify-between gap-4 border-b border-dotted border-[#1B4332]/25 pb-3 sm:flex-row sm:items-center">
        <div className="-mx-1 flex items-center gap-6 overflow-x-auto px-1 no-scrollbar sm:gap-8" role="tablist" aria-label={isRtl ? 'نوع القائمة' : 'Listing type'}>
          <button
            role="tab"
            aria-selected={activeTab === 'procedures'}
            onClick={() => {
              setActiveTab('procedures');
              setSearchQuery('');
            }}
            className={`shrink-0 whitespace-nowrap text-[15px] font-semibold transition-colors cursor-pointer sm:text-base ${
              activeTab === 'procedures'
                ? 'text-[#1B4332] underline decoration-[#1B4332] underline-offset-[6px]'
                : 'text-[#5D6B64] hover:text-[#1B4332]'
            }`}
          >
            {isRtl ? 'الإجراءات الطبية الفردية' : 'Individual treatments'}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'packages'}
            onClick={() => {
              setActiveTab('packages');
              setSearchQuery('');
            }}
            className={`shrink-0 whitespace-nowrap text-[15px] font-semibold transition-colors cursor-pointer sm:text-base ${
              activeTab === 'packages'
                ? 'text-[#1B4332] underline decoration-[#1B4332] underline-offset-[6px]'
                : 'text-[#5D6B64] hover:text-[#1B4332]'
            }`}
          >
            {isRtl ? 'حزم العلاج الشاملة' : 'All-inclusive packages'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2" role="group" aria-label={isRtl ? 'العملة' : 'Currency'}>
          <span className="eyebrow">{isRtl ? 'العملة' : 'Currency'}</span>
          <div className="flex flex-wrap items-center gap-3">
            {(['USD', 'OMR', 'SAR', 'AED'] as const).map((curr) => (
              <button
                key={curr}
                onClick={() => setCurrency(curr)}
                aria-pressed={currency === curr}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  currency === curr
                    ? 'text-[#1B4332] underline underline-offset-4'
                    : 'text-[#5D6B64] hover:text-[#1B4332]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search + speciality filter */}
      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D6B64]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeTab === 'procedures'
                ? (isRtl ? 'ابحث عن علاج أو تخصص' : 'Search a treatment or speciality')
                : (isRtl ? 'ابحث في الحزم الشاملة' : 'Search all-inclusive packages')
            }
            aria-label={isRtl ? 'ابحث في القائمة' : 'Search the list'}
            className="w-full rounded-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent py-3 pe-9 ps-7 text-base text-[#1B4332] placeholder-[#5D6B64] focus:border-[#1B4332] focus:outline-none focus:ring-0"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label={isRtl ? 'مسح البحث' : 'Clear search'}
              className="absolute end-0 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-[#5D6B64] hover:text-[#1B4332]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {activeTab === 'procedures' && (
          <div className="relative">
            <label htmlFor="speciality-filter" className="sr-only">
              {isRtl ? 'التخصص' : 'Speciality'}
            </label>
            <select
              id="speciality-filter"
              value={selectedSpeciality}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedSpeciality(e.target.value)}
              className="w-full cursor-pointer appearance-none rounded-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent py-3 pe-8 ps-0 text-base text-[#1B4332] focus:border-[#1B4332] focus:outline-none focus:ring-0 sm:w-auto sm:min-w-[240px]"
            >
              {specialities.map((spec) => (
                <option key={spec.key} value={spec.key}>
                  {isRtl ? spec.ar : spec.en}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute end-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D6B64]"
            />
          </div>
        )}
      </div>

      {/* ── Treatments list ─────────────────────────────────────────────────── */}
      {activeTab === 'procedures' ? (
        filteredTreatments.length > 0 ? (
          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-dotted border-[#1B4332]/25 pb-3">
              <span className="text-sm text-[#5D6B64]">
                {isRtl
                  ? `${filteredTreatments.length} علاجاً متوفراً`
                  : `${filteredTreatments.length} treatments available`}
              </span>
              <span className="text-sm text-[#5D6B64]">
                {isRtl ? 'أسعار 2026 الاسترشادية' : 'Indicative 2026 prices'}
              </span>
            </div>

            <div className="divide-y divide-dotted divide-[#1B4332]/25">
              {filteredTreatments.map((treatment) => {
                const title = isRtl ? treatment.nameAr : treatment.name;
                const speciality = isRtl ? treatment.specialityAr : treatment.speciality;

                return (
                  <Link
                    key={treatment.slug}
                    href={`/treatments/${treatment.slug}`}
                    className="group grid grid-cols-1 gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline"
                  >
                    <div>
                      <span className="eyebrow">{speciality}</span>
                      <h2 className="type-h3 mt-1.5 transition-colors group-hover:text-[#2D6A4F]">
                        {title}
                      </h2>
                    </div>

                    <p dir="ltr" className="font-display text-lg leading-none text-[#1B4332] tabular-nums md:text-end md:text-xl">
                      {formatPrice(treatment.costTable.keralaMin)} – {formatPrice(treatment.costTable.keralaMax)}
                    </p>
                    <span className="sr-only">{learnMoreText}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-4 border-b border-dotted border-[#1B4332]/25 py-14 text-center">
            <h3 className="type-h3">
              {isRtl ? 'لم نعثر على علاج مطابق' : 'No treatment matches that search'}
            </h3>
            <p className="text-base leading-relaxed text-[#3D4A43]">
              {isRtl
                ? 'أخبرنا بحالتك وسنعد لك تقديراً.'
                : 'Share your case and we will prepare an estimate.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
              <Link
                href="/get-estimate"
                className="text-base font-semibold text-[#1B4332] underline decoration-[#1B4332]/25 underline-offset-4 hover:decoration-[#1B4332]"
              >
                {isRtl ? 'أرسل متطلباتك الطبية' : 'Submit your requirements'}
              </Link>
              <button
                onClick={resetFilters}
                className="cursor-pointer text-base font-semibold text-[#1B4332] underline decoration-[#1B4332]/25 underline-offset-4 hover:decoration-[#1B4332]"
              >
                {isRtl ? 'إعادة تعيين البحث' : 'Reset search'}
              </button>
            </div>
          </div>
        )
      ) : (
        /* ── Packages list ─────────────────────────────────────────────────── */
        filteredPackages.length > 0 ? (
          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-dotted border-[#1B4332]/25 pb-3">
              <span className="text-sm text-[#5D6B64]">
                {isRtl
                  ? `${filteredPackages.length} حزمة علاج شاملة`
                  : `${filteredPackages.length} all-inclusive packages`}
              </span>
              <span className="text-sm text-[#5D6B64]">
                {isRtl ? 'التكلفة تقديرية' : 'Indicative prices'}
              </span>
            </div>

            <div className="divide-y divide-dotted divide-[#1B4332]/25">
              {filteredPackages.map((pkg) => {
                const name = isRtl ? pkg.nameAr : pkg.name;
                const desc = isRtl ? pkg.descAr : pkg.descEn;
                const includes = isRtl ? pkg.includesAr : pkg.includesEn;
                const hotelInfo = isRtl ? pkg.hotelTierAr : pkg.hotelTierEn;

                return (
                  <article
                    key={pkg.id}
                    className="grid grid-cols-1 gap-x-10 gap-y-5 py-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start"
                    dir={isRtl ? 'rtl' : 'ltr'}
                  >
                    <div>
                      <span className="eyebrow">
                        {pkg.durationDays} {isRtl ? 'يوماً' : 'days'} · {hotelInfo}
                      </span>
                      <h2 className="type-h3 mt-1.5">{name}</h2>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#3D4A43]">
                        {desc}
                      </p>

                      <details className="group mt-3">
                        <summary className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#1B4332] [&::-webkit-details-marker]:hidden">
                          {isRtl ? 'ما تشمله الحزمة' : 'What the package includes'}
                          <ChevronDown
                            aria-hidden="true"
                            className="h-4 w-4 text-[#5D6B64] transition-transform group-open:rotate-180"
                          />
                        </summary>
                        <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                          {includes.map((inc, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3D4A43]">
                              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C6D37]" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </div>

                    <div className="flex flex-col gap-4 lg:items-end lg:text-end">
                      <div>
                        <span className="eyebrow">
                          {isRtl ? 'التكلفة التقديرية' : 'Indicative cost'}
                        </span>
                        <p dir="ltr" className="mt-1 font-display text-xl leading-none text-[#1B4332] tabular-nums lg:text-2xl">
                          {formatPrice(pkg.costMin)} – {formatPrice(pkg.costMax)}
                        </p>
                      </div>

                      <Link
                        href="/get-estimate"
                        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
                      >
                        {isRtl ? 'اطلب هذه الحزمة' : 'Request this package'}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-4 border-b border-dotted border-[#1B4332]/25 py-14 text-center">
            <h3 className="type-h3">
              {isRtl ? 'لم نعثر على حزم مطابقة' : 'No packages match that search'}
            </h3>
            <p className="text-base leading-relaxed text-[#3D4A43]">
              {isRtl
                ? 'جرّب كلمة أخرى، أو أرسل حالتك وسنقترح حزمة مناسبة.'
                : 'Try another keyword, or send your case and we will suggest a package.'}
            </p>
            <button
              onClick={resetFilters}
              className="cursor-pointer text-base font-semibold text-[#1B4332] underline decoration-[#1B4332]/25 underline-offset-4 hover:decoration-[#1B4332]"
            >
              {isRtl ? 'إعادة تعيين البحث' : 'Reset search'}
            </button>
          </div>
        )
      )}
    </div>
  );
}
