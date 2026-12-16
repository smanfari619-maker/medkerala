'use client';

import React, { useMemo, useState } from 'react';
import PremiumImage from '@/components/ui/PremiumImage';
import { Link } from '@/i18n/routing';
import { BookOpen, Search, X } from 'lucide-react';

export interface BlogCardData {
  slug: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  date: string;
  category: string;
  categoryAr: string;
  readTime: string;
  image?: string;
}

interface Props {
  locale: string;
  posts: BlogCardData[];
}

interface CategoryPillar {
  id: string;
  labelEn: string;
  labelAr: string;
  matches: (post: BlogCardData) => boolean;
}

const CATEGORY_PILLARS: CategoryPillar[] = [
  { id: 'all', labelEn: 'All guides', labelAr: 'جميع الأدلة', matches: () => true },
  {
    id: 'ayurveda',
    labelEn: 'Ayurveda & wellness',
    labelAr: 'الأيورفيدا والعافية',
    matches: (post) => /ayurveda|wellness|kottakkal|panchakarma|herbs|recovery|alopecia|stroke/i.test(`${post.category} ${post.slug}`),
  },
  {
    id: 'surgeries',
    labelEn: 'Treatments & care',
    labelAr: 'العلاجات والرعاية',
    matches: (post) => /ortho|cardiac|bypass|knee|spine|dental|cancer|oncology|fertility|ivf|bariatric|eye|lasik|urology|kidney/i.test(`${post.category} ${post.slug}`),
  },
  {
    id: 'international',
    labelEn: 'Patient destinations',
    labelAr: 'وجهات المرضى',
    matches: (post) => /saudi|uae|dubai|oman|maldives|gcc|uk|usa|countries|international/i.test(`${post.category} ${post.slug}`),
  },
  {
    id: 'travel-costs',
    labelEn: 'Travel & costs',
    labelAr: 'السفر والتكاليف',
    matches: (post) => /visa|pack|logistics|travel|cost|comparison|turkey|thailand|safe|reviews|checklists/i.test(`${post.category} ${post.slug}`),
  },
];

const PAGE_SIZE = 8;

export default function BlogListClient({ locale, posts }: Props) {
  const isRtl = locale === 'ar';
  const [selectedPillarId, setSelectedPillarId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const sortedPosts = useMemo(() => [...posts].reverse(), [posts]);
  const filteredPosts = useMemo(() => {
    const activePillar = CATEGORY_PILLARS.find((pillar) => pillar.id === selectedPillarId) ?? CATEGORY_PILLARS[0];
    const query = searchQuery.trim().toLocaleLowerCase();

    return sortedPosts.filter((post) => {
      if (activePillar.id !== 'all' && !activePillar.matches(post)) return false;
      if (!query) return true;
      return `${post.title} ${post.titleAr} ${post.excerpt} ${post.excerptAr} ${post.category} ${post.slug}`
        .toLocaleLowerCase()
        .includes(query);
    });
  }, [sortedPosts, selectedPillarId, searchQuery]);

  const pillarCounts = useMemo<Record<string, number>>(
    () => Object.fromEntries(
      CATEGORY_PILLARS.map((pillar) => [
        pillar.id,
        pillar.id === 'all' ? sortedPosts.length : sortedPosts.filter(pillar.matches).length,
      ])
    ),
    [sortedPosts]
  );

  const showFeatured = selectedPillarId === 'all' && !searchQuery.trim();
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const listPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;
  const visiblePosts = listPosts.slice(0, visibleCount);
  const shownCount = (featuredPost ? 1 : 0) + visiblePosts.length;

  const resetFilters = () => {
    setSelectedPillarId('all');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-8">
      <section aria-label={isRtl ? 'البحث في الأدلة' : 'Find a guide'} className="space-y-5">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D6B64]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder={isRtl
              ? 'ابحث عن علاج أو وجهة...'
              : 'Search a treatment or destination…'}
            aria-label={isRtl ? 'ابحث في الأدلة' : 'Search guides'}
            className="w-full rounded-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent py-3 pe-9 ps-7 text-base text-[#1B4332] placeholder-[#5D6B64] focus:border-[#1B4332] focus:outline-none focus:ring-0"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setVisibleCount(PAGE_SIZE); }}
              aria-label={isRtl ? 'مسح البحث' : 'Clear search'}
              className="absolute end-0 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-[#5D6B64] hover:text-[#1B4332]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="-mx-1 flex items-center gap-5 overflow-x-auto border-y border-dotted border-[#1B4332]/25 px-1 py-2.5 no-scrollbar sm:flex-wrap">
          {CATEGORY_PILLARS.map((pillar) => {
            const selected = selectedPillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => { setSelectedPillarId(pillar.id); setVisibleCount(PAGE_SIZE); }}
                aria-pressed={selected}
                className={`flex shrink-0 items-baseline gap-1.5 text-[13px] transition-colors cursor-pointer sm:text-sm ${
                  selected
                    ? 'font-semibold text-[#1B4332] underline underline-offset-[6px]'
                    : 'text-[#5D6B64] hover:text-[#1B4332]'
                }`}
              >
                <span>{isRtl ? pillar.labelAr : pillar.labelEn}</span>
                <span className="font-display text-xs tabular-nums text-[#8C6D37]">
                  {pillarCounts[pillar.id]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dotted border-[#1B4332]/25 pb-3 text-sm">
        <p aria-live="polite" className="text-[#5D6B64]">
          <span className="font-semibold text-[#1B4332]">{filteredPosts.length}</span>{' '}
          {isRtl ? 'دليل' : filteredPosts.length === 1 ? 'guide' : 'guides'}
          {searchQuery && <span className="ms-1">“{searchQuery}”</span>}
        </p>
        {(searchQuery || selectedPillarId !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 hover:decoration-[#1B4332]"
          >
            {isRtl ? 'مسح التصفية' : 'Clear filters'}
          </button>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="max-w-xl space-y-4 border-b border-dotted border-[#1B4332]/25 py-12">
          <h2 className="type-h3">{isRtl ? 'لم نعثر على أدلة مطابقة' : 'No guides match'}</h2>
          <p className="text-sm leading-relaxed text-[#4A5C52]">
            {isRtl ? 'جرّب عبارة أخرى أو امسح التصفية.' : 'Try a broader search, or clear the filters.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 hover:decoration-[#1B4332]"
          >
            {isRtl ? 'عرض جميع الأدلة' : 'Browse all guides'}
          </button>
        </div>
      ) : (
        <>
          {featuredPost && (
            <article className="group grid gap-8 border-b border-dotted border-[#1B4332]/25 pb-9 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,0.97fr)] lg:gap-12">
              <Link
                href={`/blog/${featuredPost.slug}`}
                aria-label={isRtl ? `اقرأ ${featuredPost.titleAr}` : `Read ${featuredPost.title}`}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e7ede7]"
              >
                {featuredPost.image ? (
                  <PremiumImage
                    src={featuredPost.image}
                    alt={isRtl ? featuredPost.titleAr : featuredPost.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-[#527560]">
                    <BookOpen className="h-10 w-10" />
                  </div>
                )}
              </Link>

              <div className="flex max-w-xl flex-col justify-center gap-4">
                <p className="text-xs text-[#5D6B64]">
                  {isRtl ? featuredPost.categoryAr : featuredPost.category}
                  <span aria-hidden="true" className="mx-1.5 text-[#1B4332]/25">·</span>
                  {featuredPost.date}
                </p>
                <h2 className="type-title">
                  <Link href={`/blog/${featuredPost.slug}`} className="transition-colors hover:text-[#2D6A4F]">
                    {isRtl ? featuredPost.titleAr : featuredPost.title}
                  </Link>
                </h2>
                <p className="line-clamp-3 text-sm leading-relaxed text-[#3D4A43] sm:text-base">
                  {isRtl ? featuredPost.excerptAr : featuredPost.excerpt}
                </p>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
                >
                  {isRtl ? 'اقرأ الدليل' : 'Read the guide'}
                </Link>
              </div>
            </article>
          )}

          <div className="grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-2 xl:grid-cols-3">
            {visiblePosts.map((post) => (
              <article key={post.slug} className="flex">
                <div className="flex flex-1 flex-col border-e border-b border-dotted border-[#1B4332]/25">
                  <Link
                    href={`/blog/${post.slug}`}
                    aria-label={isRtl ? `اقرأ ${post.titleAr}` : `Read ${post.title}`}
                    className="relative block aspect-[1.85/1] overflow-hidden bg-[#e7ede7]"
                  >
                    {post.image ? (
                      <PremiumImage
                        src={post.image}
                        alt={isRtl ? post.titleAr : post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-[#527560]">
                        <BookOpen className="h-8 w-8" />
                      </div>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col gap-2.5 p-5">
                    <p className="text-xs text-[#5D6B64]">
                      {isRtl ? post.categoryAr : post.category}
                      <span aria-hidden="true" className="mx-1.5 text-[#1B4332]/25">·</span>
                      {post.date}
                    </p>
                    <h3 className="type-h4">
                      <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-[#2D6A4F]">
                        {isRtl ? post.titleAr : post.title}
                      </Link>
                    </h3>
                    <p className="mt-auto text-xs text-[#5D6B64]">{post.readTime}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {listPosts.length > visibleCount && (
            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="cursor-pointer text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
              >
                {isRtl ? 'عرض المزيد من الأدلة' : 'Load more guides'}
              </button>
              <span className="text-xs text-[#5D6B64]">
                {isRtl ? `عرض ${shownCount} من ${filteredPosts.length}` : `Showing ${shownCount} of ${filteredPosts.length}`}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
