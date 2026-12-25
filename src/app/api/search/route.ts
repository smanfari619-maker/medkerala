import { NextRequest, NextResponse } from 'next/server';
import { TREATMENTS, BLOG_POSTS } from '@/lib/data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const locale = searchParams.get('locale') === 'ar' ? 'ar' : 'en';
  const isRtl = locale === 'ar';

  if (!q) {
    return NextResponse.json({ results: [] }, {
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
    });
  }

  const treatments = TREATMENTS.filter((x) =>
    [x.name, x.nameAr, x.speciality, x.specialityAr, x.tagline, x.taglineAr]
      .join(' ')
      .toLowerCase()
      .includes(q)
  ).map((x) => ({
    kind: isRtl ? 'علاج' : 'Treatment',
    href: `/treatments/${x.slug}`,
    label: isRtl ? x.nameAr : x.name,
    meta: isRtl ? x.specialityAr : x.speciality,
  }));

  const guides = BLOG_POSTS.filter((x) =>
    [x.title, x.titleAr, x.category, x.categoryAr, x.excerpt, x.excerptAr]
      .join(' ')
      .toLowerCase()
      .includes(q)
  ).map((x) => ({
    kind: isRtl ? 'دليل' : 'Guide',
    href: `/blog/${x.slug}`,
    label: isRtl ? x.titleAr : x.title,
    meta: isRtl ? x.categoryAr : x.category,
  }));

  return NextResponse.json(
    { results: [...treatments, ...guides].slice(0, 8) },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
  );
}
