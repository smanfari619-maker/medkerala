import type { Metadata } from 'next';

const BASE_URL = 'https://www.treatinkerala.com';
const DEFAULT_OG_IMAGE = {
  url: `${BASE_URL}/images/caring_doctor_patient_hero.png`,
  width: 1024,
  height: 1024,
  alt: 'TreatInKerala — JCI & NABH Accredited Healthcare in Kerala',
};

// Google truncates SEO titles at roughly 60 characters. Trim long titles at the
// last natural separator (or word boundary) that still fits, so the leading
// keywords survive and the trailing brand/qualifier is dropped instead of a word.
const TITLE_SEPARATORS = [' | ', ' — ', ' – ', ' - ', ': ', '? ', '؟ ', '، ', ', ', ' ('];

export function seoTitle(title: string, maxLength = 60): string {
  const clean = title.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;

  let bestCut = 0;
  for (const separator of TITLE_SEPARATORS) {
    let index = clean.indexOf(separator);
    while (index !== -1) {
      if (index >= 20 && index <= maxLength && index > bestCut) bestCut = index;
      index = clean.indexOf(separator, index + separator.length);
    }
  }
  if (bestCut) return clean.slice(0, bestCut);

  const hardCut = clean.slice(0, maxLength - 1);
  const lastSpace = hardCut.lastIndexOf(' ');
  const trimmed = lastSpace >= 20 ? hardCut.slice(0, lastSpace) : hardCut;
  return `${trimmed.replace(/[\s,;:&|—–-]+$/, '')}…`;
}

// Google shows roughly 155–160 characters of a meta description. Prefer a
// sentence cut near the limit, otherwise trim at a word boundary so the copy
// fills the snippet instead of stopping at the first short sentence.
export function seoDescription(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;

  const slice = clean.slice(0, maxLength);
  const sentenceEnd = slice.lastIndexOf('. ');
  if (sentenceEnd >= Math.round(maxLength * 0.75)) return slice.slice(0, sentenceEnd + 1);

  const wordEnd = slice.lastIndexOf(' ');
  let cut = wordEnd > 60 ? slice.slice(0, wordEnd) : slice;
  cut = cut.replace(/[\s,;:&|—–-]+$/, '');
  cut = cut.replace(/\s+(and|or|with|for|in|to|of|the|a|an|from|at|by)$/i, '');
  cut = cut.replace(/[\s,;:&|—–-]+$/, '');
  return `${cut}…`;
}

export type BuildPageMetadataOptions = {
  locale: string;
  /** Route path starting with `/` (e.g. `'/about'`), or `''` for the locale home page. */
  path: string;
  title: string;
  description: string;
  /** Skip `seoTitle` trimming for hand-tuned meta titles. */
  exactTitle?: boolean;
  keywords?: string[];
  type?: 'website' | 'article';
  images?: { url: string; width?: number; height?: number; alt?: string }[];
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  authors?: string[];
};

/**
 * Builds consistent Next.js Metadata with canonical, hreflang, OpenGraph, and Twitter tags
 * so child pages never inherit stale homepage OG URLs or lose default OG images.
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  exactTitle = false,
  keywords,
  type = 'website',
  images,
  publishedTime,
  modifiedTime,
  section,
  authors,
}: BuildPageMetadataOptions): Metadata {
  const isAr = locale === 'ar';
  const normalizedPath = path === '/' ? '' : path;
  const metaTitle = exactTitle ? title : seoTitle(title);
  const metaDescription = seoDescription(description);
  const canonicalPath = `/${locale}${normalizedPath}`;
  const ogImages = images && images.length > 0
    ? images
    : [{ ...DEFAULT_OG_IMAGE, alt: isAr ? 'علاج في كيرلا' : DEFAULT_OG_IMAGE.alt }];

  return {
    title: metaTitle,
    description: metaDescription,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en${normalizedPath}`,
        ar: `/ar${normalizedPath}`,
        'x-default': `/en${normalizedPath}`,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${BASE_URL}${canonicalPath}`,
      siteName: isAr ? 'علاج في كيرلا' : 'TreatInKerala',
      locale: isAr ? 'ar_SA' : 'en_US',
      type,
      images: ogImages,
      ...(type === 'article'
        ? {
            publishedTime,
            modifiedTime,
            section,
            authors,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: ogImages.map((img) => img.url),
    },
  };
}
