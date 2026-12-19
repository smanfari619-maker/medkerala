'use client';

import React, { useState } from 'react';
import { Link } from '@/i18n/routing';
import PremiumImage from '@/components/ui/PremiumImage';
import { ArrowRight, Clock, MapPin, Accessibility } from 'lucide-react';
import type { KeralaTour, TourPaceTag } from '@/lib/tours';

interface Props {
  tours: KeralaTour[];
  locale: string;
}

export default function ToursGridClient({ tours, locale }: Props) {
  const isRtl = locale === 'ar';
  const [filter, setFilter] = useState<'all' | TourPaceTag>('all');

  const filters: { id: 'all' | TourPaceTag; labelEn: string; labelAr: string }[] = [
    { id: 'all', labelEn: 'All tours', labelAr: 'كل الجولات' },
    { id: 'easy', labelEn: 'Easy & accessible', labelAr: 'سهل ومهيأ' },
    { id: 'companions', labelEn: 'For companions', labelAr: 'للمرافقين' },
    { id: 'recovery', labelEn: 'Cleared recovery', labelAr: 'بعد موافقة الطبيب' },
  ];

  const regularTours = tours.filter((t) => !t.featured);
  const featured = tours.find((t) => t.featured);
  const visibleTours =
    filter === 'all' ? regularTours : regularTours.filter((t) => t.tags.includes(filter));

  return (
    <div className="space-y-10">
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2.5" role="group" aria-label={isRtl ? 'تصفية الجولات' : 'Filter tours'}>
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className={`min-h-11 cursor-pointer rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                active
                  ? 'border-[#1B4332] bg-[#1B4332] text-white shadow-xs'
                  : 'border-[#1B4332]/20 bg-white text-[#1B4332] hover:border-[#1B4332]/50 hover:bg-[#FAF7F2]'
              }`}
            >
              {isRtl ? f.labelAr : f.labelEn}
            </button>
          );
        })}
      </div>

      {/* Tour Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTours.map((tour) => (
          <Link
            key={tour.slug}
            href={`/kerala-experience/${tour.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#1B4332]/12 bg-white transition-all duration-300 hover:border-[#1B4332]/35 hover:shadow-[0_14px_32px_-16px_rgba(27,67,50,0.22)]"
          >
            <div className="relative h-52 w-full overflow-hidden bg-[#EAE5DC]">
              <PremiumImage
                src={tour.image}
                alt={isRtl ? tour.titleAr : tour.titleEn}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#1B4332] shadow-xs">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isRtl ? tour.durationAr : tour.durationEn}</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#8C6D37]">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isRtl ? tour.locationAr : tour.locationEn}</span>
              </div>

              <h2 className="type-h4 mb-2 transition-colors group-hover:text-[#2D6A4F]">
                {isRtl ? tour.titleAr : tour.titleEn}
              </h2>

              <p className="mb-4 flex-1 text-sm leading-relaxed text-[#3D4A43]">
                {isRtl ? tour.summaryAr : tour.summaryEn}
              </p>

              <div className="mb-4 flex items-start gap-2 rounded-lg bg-[#F3EFE8] px-3 py-2 text-xs text-[#2C3E35]">
                <Accessibility className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D6A4F]" aria-hidden="true" />
                <span>{isRtl ? tour.walkingLevelAr : tour.walkingLevelEn}</span>
              </div>

              <div className="flex items-center justify-between border-t border-dotted border-[#1B4332]/20 pt-4 text-sm font-semibold text-[#1B4332]">
                <span>{isRtl ? 'عرض التفاصيل والمسار' : 'View itinerary & details'}</span>
                <ArrowRight className={`h-4 w-4 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Flagship Circuit */}
      {featured && (filter === 'all' || featured.tags.includes(filter)) && (
        <Link
          href={`/kerala-experience/${featured.slug}`}
          className="group relative block overflow-hidden rounded-2xl bg-[#1B4332] text-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[240px] lg:col-span-5">
              <PremiumImage
                src={featured.image}
                alt={isRtl ? featured.titleAr : featured.titleEn}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center space-y-4 p-7 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#D4A96A]">
                <span className="uppercase tracking-[0.14em]">
                  {isRtl ? 'الجولة المميزة' : 'Flagship circuit'}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white/85">{isRtl ? featured.durationAr : featured.durationEn}</span>
              </div>

              <h2 className="type-title text-white">
                {isRtl ? featured.titleAr : featured.titleEn}
              </h2>

              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                {isRtl ? featured.summaryAr : featured.summaryEn}
              </p>

              <p className="flex items-center gap-2 text-xs font-medium text-white/75">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4A96A]" aria-hidden="true" />
                <span>{isRtl ? featured.locationAr : featured.locationEn}</span>
              </p>

              <div className="pt-2">
                <span className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#1B4332] transition-colors group-hover:bg-[#FAF7F2]">
                  <span>{isRtl ? 'استكشف البرنامج الكامل' : 'Explore 8-day itinerary'}</span>
                  <ArrowRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}
