import { SITE_CONFIG } from './config';

const BASE_URL = 'https://www.treatinkerala.com';
const ORG_ID = `${BASE_URL}/#organization`;
const LOGO_OBJECT = {
  '@type': 'ImageObject',
  'url': `${BASE_URL}/icon.png`,
  'width': 359,
  'height': 359,
};

export function getMedicalOrganizationSchema(locale: string) {
  const isAr = locale === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    '@id': ORG_ID,
    'name': isAr ? 'علاج في كيرلا' : 'TreatInKerala',
    'url': BASE_URL,
    'logo': LOGO_OBJECT,
    'description': isAr
      ? 'علاج في كيرلا شركة متخصصة في تنسيق السياحة العلاجية تأسست عام 2026 في كاليكوت، وتربط المرضى الدوليين بمستشفيات كيرلا الحاصلة على اعتمادات JCI و NABH ومراكز الأيورفيدا المعتمدة.'
      : 'TreatInKerala, founded in 2026 in Calicut, is a dedicated medical tourism coordination company connecting international patients with JCI and NABH accredited hospitals and Ayurveda centres in Kerala, India.',
    'foundingDate': '2026',
    'foundingLocation': {
      '@type': 'Place',
      'name': 'Calicut, Kerala, India'
    },
    'slogan': isAr
      ? 'تنسيق متخصص للسياحة العلاجية في كيرلا منذ 2026'
      : 'Dedicated medical tourism coordination in Kerala since 2026',
    'email': SITE_CONFIG.email,
    'telephone': SITE_CONFIG.phoneRaw,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Hilite Business Park, Near Bypass Junction',
      'addressLocality': 'Calicut',
      'addressRegion': 'Kerala',
      'addressCountry': 'IN',
      'postalCode': '673014'
    },
    'priceRange': '$$',
    'currenciesAccepted': 'USD, AED, SAR, OMR, KWD, QAR, GBP, EUR',
    'paymentAccepted': 'Cash, Credit Card, Bank Wire Transfer',
    'contactPoint': [
      {
        '@type': 'ContactPoint',
        'telephone': SITE_CONFIG.phoneRaw,
        'contactType': 'international patient medical coordinator',
        'email': SITE_CONFIG.email,
        'availableLanguage': ['English', 'Arabic', 'Malayalam'],
        'areaServed': ['AE', 'SA', 'OM', 'KW', 'QA', 'BH', 'GB', 'US']
      }
    ],
    'medicalSpecialty': [
      'Cardiology',
      'Cardiovascular Surgery',
      'Orthopedic Surgery',
      'Joint Replacement',
      'Dentistry',
      'Dental Implantology',
      'Reproductive Endocrinology & Infertility',
      'In Vitro Fertilization',
      'Ayurvedic Medicine',
      'Panchakarma',
      'Oncology',
      'Neurology',
      'Neurosurgery & Spine Surgery',
      'Gastroenterology',
      'Bariatric Surgery',
      'Ophthalmology',
      'Urology'
    ],
    'areaServed': [
      { '@type': 'Country', 'name': 'United Arab Emirates', 'identifier': 'AE' },
      { '@type': 'Country', 'name': 'Saudi Arabia', 'identifier': 'SA' },
      { '@type': 'Country', 'name': 'Oman', 'identifier': 'OM' },
      { '@type': 'Country', 'name': 'Kuwait', 'identifier': 'KW' },
      { '@type': 'Country', 'name': 'Qatar', 'identifier': 'QA' },
      { '@type': 'Country', 'name': 'Bahrain', 'identifier': 'BH' },
      { '@type': 'Country', 'name': 'United Kingdom', 'identifier': 'GB' },
      { '@type': 'Country', 'name': 'Germany', 'identifier': 'DE' },
      { '@type': 'Country', 'name': 'France', 'identifier': 'FR' },
      { '@type': 'Country', 'name': 'Nigeria', 'identifier': 'NG' },
      { '@type': 'Country', 'name': 'Kenya', 'identifier': 'KE' }
    ],
  };
}

export function getFAQSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a
      }
    }))
  };
}

export function getBlogPostingSchema(post: {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  locale: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'url': `https://www.treatinkerala.com/${post.locale}/blog/${post.slug}`,
    'datePublished': post.date,
    'author': {
      '@type': 'Person',
      'name': 'Muhsina TP',
      'jobTitle': 'Chief Medical Coordinator'
    },
    'publisher': {
      '@type': 'Organization',
      '@id': ORG_ID,
      'name': 'TreatInKerala',
      'logo': LOGO_OBJECT
    }
  };
}

export function getBreadcrumbSchema(paths: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': paths.map((p, idx) => ({
      '@type': 'ListItem',
      'position': idx + 1,
      'name': p.name,
      'item': p.url
    }))
  };
}

export function getMedicalProcedureSchema(locale: string, treatment: {
  name: string;
  nameAr: string;
  overview: string;
  overviewAr: string;
  slug: string;
  speciality: string;
  specialityAr: string;
  costTable?: {
    keralaMin: number;
    keralaMax: number;
    uk: number;
    usa: number;
    uae: number;
  };
}) {
  const isAr = locale === 'ar';

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    'name': isAr ? treatment.nameAr : treatment.name,
    'description': isAr ? treatment.overviewAr : treatment.overview,
    'url': `${BASE_URL}/${locale}/treatments/${treatment.slug}`,
    'procedureType': 'https://schema.org/TherapeuticProcedure',
    'relevantSpecialty': {
      '@type': 'MedicalSpecialty',
      'name': isAr ? treatment.specialityAr : treatment.speciality
    },
    'guideline': {
      '@type': 'MedicalGuideline',
      'evidenceOrigin': 'JCI & NABH Accredited Partner Hospitals in Kerala'
    }
  };
}

export function getMedicalWebPageSchema(locale: string, pageData: {
  title: string;
  description: string;
  slug: string;
  datePublished?: string;
  dateModified?: string;
  speakableSelectors?: string[];
}) {
  const isAr = locale === 'ar';
  const normalizedSlug = pageData.slug.replace(/^\/+/, '');
  const url = normalizedSlug ? `${BASE_URL}/${locale}/${normalizedSlug}` : `${BASE_URL}/${locale}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    'name': pageData.title,
    'description': pageData.description,
    'url': url,
    'inLanguage': isAr ? 'ar' : 'en',
    'datePublished': pageData.datePublished || '2026-01-15',
    'dateModified': pageData.dateModified || '2026-12-15',
    'author': {
      '@type': 'Person',
      'name': 'Muhsina TP',
      'jobTitle': isAr ? 'كبير المنسقين الطبيين' : 'Chief Medical Coordinator',
      'worksFor': {
        '@id': ORG_ID
      }
    },
    'publisher': {
      '@id': ORG_ID
    },
    ...(pageData.speakableSelectors ? {
      'speakable': {
        '@type': 'SpeakableSpecification',
        'cssSelector': pageData.speakableSelectors
      }
    } : {})
  };
}

export function getLocalBusinessSchema(locale: string) {
  const isAr = locale === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${BASE_URL}/#localbusiness`,
    'parentOrganization': { '@id': ORG_ID },
    'name': isAr ? 'علاج في كيرلا' : 'TreatInKerala',
    'image': `${BASE_URL}/icon.png`,
    'url': BASE_URL,
    'telephone': SITE_CONFIG.phoneRaw,
    'email': SITE_CONFIG.email,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Hilite Business Park, Near Bypass Junction',
      'addressLocality': 'Calicut',
      'addressRegion': 'Kerala',
      'addressCountry': 'IN',
      'postalCode': '673014'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 11.2588,
      'longitude': 75.7804
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      'opens': '00:00',
      'closes': '23:59'
    }
  };
}

export function getHowToSchema(title: string, steps: { name: string; text: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': title,
    'step': steps.map((s, idx) => ({
      '@type': 'HowToStep',
      'position': idx + 1,
      'name': s.name,
      'itemListElement': [
        {
          '@type': 'HowToDirection',
          'text': s.text
        }
      ]
    }))
  };
}

export function getItemListSchema(name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': name,
    'numberOfItems': items.length,
    'itemListElement': items.map((item, idx) => ({
      '@type': 'ListItem',
      'position': idx + 1,
      'name': item.name,
      'url': item.url
    }))
  };
}

export function getTouristTripSchema(locale: string, tour: {
  slug: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  bestForEn: string;
  bestForAr: string;
  itinerary: { titleEn: string; titleAr: string; descEn: string; descAr: string }[];
}) {
  const isAr = locale === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    'name': isAr ? tour.titleAr : tour.titleEn,
    'description': isAr ? tour.descriptionAr : tour.descriptionEn,
    'url': `${BASE_URL}/${locale}/kerala-experience/${tour.slug}`,
    'image': `${BASE_URL}${tour.image}`,
    'touristType': isAr ? tour.bestForAr : tour.bestForEn,
    'provider': { '@id': ORG_ID },
    'itinerary': {
      '@type': 'ItemList',
      'numberOfItems': tour.itinerary.length,
      'itemListElement': tour.itinerary.map((day, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': isAr ? day.titleAr : day.titleEn,
        'description': isAr ? day.descAr : day.descEn,
      })),
    },
  };
}
