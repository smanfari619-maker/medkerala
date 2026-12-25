import { MetadataRoute } from 'next';
import { TREATMENTS, BLOG_POSTS } from '@/lib/data';
import { COUNTRY_PAGES_DATA } from '@/lib/countryPages';
import { getAllRegionalHubSlugs } from '@/lib/regionalHubs';
import { getAllTourSlugs } from '@/lib/tours';

const BASE_URL = 'https://www.treatinkerala.com';
const LOCALES = ['en', 'ar'] as const;

// Last content update for pages that do not carry their own date. Bump this when
// site copy changes; blog posts use their own publication date below.
const SITE_CONTENT_UPDATED = new Date('2026-12-26');

const DISPLAY_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// BLOG_POSTS store display dates ("October 12, 2026"); sitemap lastmod needs a Date.
function parseDisplayDate(displayDate: string): Date {
  const match = displayDate.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) return SITE_CONTENT_UPDATED;
  const monthIndex = DISPLAY_MONTHS.indexOf(match[1]);
  if (monthIndex === -1) return SITE_CONTENT_UPDATED;
  return new Date(Date.UTC(Number(match[3]), monthIndex, Number(match[2])));
}

type EntryOptions = {
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
  lastModified: Date;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Every page exists in English and Arabic; declare the cluster with x-default.
  const addLocalized = (path: string, options: EntryOptions) => {
    LOCALES.forEach((locale) => {
      entries.push({
        url: `${BASE_URL}/${locale}${path}`,
        lastModified: options.lastModified,
        changeFrequency: options.changeFrequency,
        priority: options.priority,
        alternates: {
          languages: {
            en: `${BASE_URL}/en${path}`,
            ar: `${BASE_URL}/ar${path}`,
            'x-default': `${BASE_URL}/en${path}`,
          },
        },
      });
    });
  };

  const staticPages = [
    '',
    '/treatments',
    '/packages',
    '/ayurveda',
    '/services',
    '/about',
    '/why-kerala',
    '/faq',
    '/contact',
    '/patient-stories',
    '/kerala-experience',
    '/blog',
    '/get-estimate',
    '/hospitals',
  ];

  staticPages.forEach((page) => {
    addLocalized(page, {
      changeFrequency: page === '' ? 'daily' : 'weekly',
      priority: page === '' ? 1.0 : 0.8,
      lastModified: SITE_CONTENT_UPDATED,
    });
  });

  // Legal pages: indexable, but low priority and rarely changed
  ['/privacy', '/terms'].forEach((page) => {
    addLocalized(page, {
      changeFrequency: 'yearly',
      priority: 0.3,
      lastModified: SITE_CONTENT_UPDATED,
    });
  });

  TREATMENTS.forEach((treatment) => {
    addLocalized(`/treatments/${treatment.slug}`, {
      changeFrequency: 'weekly',
      priority: 0.8,
      lastModified: SITE_CONTENT_UPDATED,
    });
  });

  Object.keys(COUNTRY_PAGES_DATA).forEach((slug) => {
    addLocalized(`/patients/${slug}`, {
      changeFrequency: 'weekly',
      priority: 0.9,
      lastModified: SITE_CONTENT_UPDATED,
    });
  });

  getAllRegionalHubSlugs().forEach((city) => {
    addLocalized(`/hospitals/${city}`, {
      changeFrequency: 'weekly',
      priority: 0.85,
      lastModified: SITE_CONTENT_UPDATED,
    });
  });

  getAllTourSlugs().forEach((slug) => {
    addLocalized(`/kerala-experience/${slug}`, {
      changeFrequency: 'monthly',
      priority: 0.75,
      lastModified: SITE_CONTENT_UPDATED,
    });
  });

  BLOG_POSTS.forEach((post) => {
    addLocalized(`/blog/${post.slug}`, {
      changeFrequency: 'monthly',
      priority: 0.6,
      lastModified: parseDisplayDate(post.updatedDate ?? post.date),
    });
  });

  return entries;
}
