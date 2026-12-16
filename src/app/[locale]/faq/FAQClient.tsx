'use client';

import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { FAQItem, FAQ_CATEGORIES } from './faqData';
import ContactCta from '@/components/common/ContactCta';

interface Props {
  locale: string;
  items: FAQItem[];
}

export default function FAQClient({ locale, items }: Props) {
  const isRtl = locale === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'why-cheaper': true,
    'kottakkal-admission': true,
  });

  // Filter items based on active category & search query
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return items.filter((item) => {
      // 1. Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // 2. Search query filter
      if (!query) return true;

      const searchableText = `${item.qEn} ${item.qAr} ${item.aEn} ${item.aAr} ${item.category}`.toLowerCase();
      return searchableText.includes(query);
    });
  }, [items, selectedCategory, searchQuery]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    FAQ_CATEGORIES.forEach((cat) => {
      if (cat.id === 'all') {
        counts[cat.id] = items.length;
      } else {
        counts[cat.id] = items.filter((it) => it.category === cat.id).length;
      }
    });
    return counts;
  }, [items]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allOpen: Record<string, boolean> = {};
    filteredItems.forEach((it) => {
      allOpen[it.id] = true;
    });
    setOpenItems(allOpen);
  };

  const collapseAll = () => {
    setOpenItems({});
  };

  return (
    <div className="page-top pb-16 lg:pb-24 bg-[#FAF7F2] min-h-screen text-slate-800">
      <div className="container-site">
        <div className="mx-auto max-w-3xl space-y-10">
        
          {/* ── HEADER ── */}
          <div className="max-w-2xl space-y-4">
            <h1 className="type-hero">
              {isRtl ? 'الأسئلة الشائعة حول العلاج في كيرلا' : 'Frequently Asked Questions: Kerala Medical Travel'}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {isRtl
                ? 'إجابات مباشرة ودقيقة حول تكاليف الجراحات، مستشفيات كوزيكود، حجز كوتاكال آريا فايديا شالا، التأشيرة الطبية، والمترجمين العرب.'
                : 'Direct answers to help you plan your journey: surgery costs, JCI hospital standards, Kottakkal AVS admissions, e-visas, and Arabic coordination.'}
            </p>
          </div>

          {/* Search + category filter */}
          <div className="space-y-5">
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
                  isRtl
                    ? 'ابحث في الأسئلة (كوتاكال، التأشيرة، التكلفة، الإقامة)...'
                    : 'Search questions (Kottakkal, visa, cost, stays)...'
                }
                aria-label={isRtl ? 'ابحث في الأسئلة' : 'Search questions'}
                className="w-full rounded-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent py-3 pe-9 ps-7 text-base text-[#1B4332] placeholder-[#5D6B64] focus:border-[#1B4332] focus:outline-none focus:ring-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isRtl ? 'مسح البحث' : 'Clear search'}
                  className="absolute end-0 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-[#5D6B64] hover:text-[#1B4332]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="-mx-1 flex items-center gap-3 overflow-x-auto border-y border-dotted border-[#1B4332]/25 px-1 py-2.5 no-scrollbar sm:flex-wrap sm:gap-5">
              {FAQ_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex shrink-0 items-baseline gap-1.5 text-[13px] transition-colors cursor-pointer sm:text-sm ${
                      isSelected
                        ? 'font-semibold text-[#1B4332] underline underline-offset-[6px]'
                        : 'text-[#5D6B64] hover:text-[#1B4332]'
                    }`}
                  >
                    <span>{isRtl ? cat.titleAr : cat.titleEn}</span>
                    <span className="font-display text-xs tabular-nums text-[#8C6D37]">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── TOOLBAR: RESULT COUNTER & EXPAND / COLLAPSE ── */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 px-1">
            <div>
              {isRtl
                ? `عرض ${filteredItems.length} من أصل ${items.length} سؤال`
                : `Showing ${filteredItems.length} of ${items.length} questions`}
              {searchQuery && (
                <span className="font-semibold text-slate-800 ms-1">
                  &ldquo;{searchQuery}&rdquo;
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={expandAll}
                className="text-emerald-700 hover:text-emerald-900 font-semibold cursor-pointer"
              >
                {isRtl ? 'فتح الكل' : 'Expand All'}
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={collapseAll}
                className="text-slate-500 hover:text-slate-700 font-semibold cursor-pointer"
              >
                {isRtl ? 'إغلاق الكل' : 'Collapse All'}
              </button>
            </div>
          </div>

          {/* ── QUESTIONS ACCORDION LIST ── */}
          {filteredItems.length > 0 ? (
            <div className="divide-y divide-dotted divide-[#1B4332]/25 border-b border-dotted border-[#1B4332]/25">
              {filteredItems.map((item) => {
                const isOpen = !!openItems[item.id];
                const q = isRtl ? item.qAr : item.qEn;
                const a = isRtl ? item.aAr : item.aEn;

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-start focus:outline-hidden"
                    >
                      <h2 className="type-h4">{q}</h2>
                      <span
                        aria-hidden="true"
                        className={`relative mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      >
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#1B4332]" />
                        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#1B4332]" />
                      </span>
                    </button>

                    {isOpen && (
                      <p className="max-w-2xl pb-6 pe-8 text-sm leading-relaxed text-[#4A5C52] text-start sm:text-base">
                        {a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Empty Search State */
            <div className="max-w-xl space-y-4 border-b border-dotted border-[#1B4332]/25 py-12">
              <h3 className="type-h3">
                {isRtl ? 'لم يتم العثور على سؤال مطابق' : 'No matching questions'}
              </h3>
              <p className="text-sm leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'جرّب كلمة أخرى أو اسأل فريقنا مباشرة عبر واتساب.'
                  : 'Try another word, or ask our desk directly on WhatsApp.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="cursor-pointer text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 hover:decoration-[#1B4332]"
              >
                {isRtl ? 'عرض جميع الأسئلة' : 'View all questions'}
              </button>
            </div>
          )}

          {/* Still have a question */}
          <div className="rounded-2xl bg-[#1B4332] p-6 text-white sm:p-10">
            <div className="max-w-2xl space-y-4">
              <h2 className="type-h3 text-white">
                {isRtl ? 'هل لديك سؤال آخر؟' : 'Have a question not listed here?'}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                {isRtl
                  ? 'أرسل تقاريرك أو استفسارك عبر واتساب؛ يرد المنسق خلال ١٥ دقيقة.'
                  : 'Send your reports or question on WhatsApp; a coordinator replies within 15 minutes.'}
              </p>
              <ContactCta
                locale={locale}
                tone="dark"
                topic="FAQ: Ask a Medical Question"
                waMessage={isRtl
                  ? 'مرحباً علاج في كيرلا، لدي استفسار طبي أود الاستشارة بشأنه'
                  : 'Hello TreatInKerala, I have a medical question I would like to consult about.'}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
