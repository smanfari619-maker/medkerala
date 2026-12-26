import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/patient-stories',
    title: isAr ? 'المستشفيات الشريكة: الاعتمادات والخدمات | علاج في كيرلا' : 'Partner Hospitals: Accreditation & Services | TreatInKerala',
    description: isAr
      ? 'تعرّف على المستشفيات ومراكز الأيورفيدا الشريكة المعتمدة JCI و NABH في كيرلا: الاعتماد، الخدمات، والمرافق.'
      : 'See what each JCI & NABH accredited partner hospital and Ayurveda centre in Kerala offers: accreditation, programmes and on-site facilities.',
  });
}

export default async function PatientStoriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const centres = [
    {
      titleEn: 'Aster Medcity, Kochi',
      titleAr: 'أستر ميدسيتي، كوتشين',
      categoryEn: 'Cardiac surgery & transplants',
      categoryAr: 'جراحة القلب وزراعة الأعضاء',
      accreditationEn: 'JCI accredited (verify with JCI)',
      accreditationAr: 'معتمد من JCI (يمكن التحقق لدى الجهة المانحة)',
      factsEn: 'Quaternary hospital in Kochi · 670 beds',
      factsAr: 'مستشفى رباعي في كوتشين · ٦٧٠ سريراً',
      highlightsEn: [
        'Cardiac surgery, cardiology and organ transplant programmes',
        'Cardiac ICU and post-operative recovery units',
        'Consultants and anaesthesia teams appointed by the hospital',
      ],
      highlightsAr: [
        'برامج جراحة القلب وأمراض القلب وزراعة الأعضاء',
        'رعاية مركزة للقلب وأقسام تعافٍ بعد الجراحة',
        'استشاريون وأطباء تخدير معتمدون لدى المستشفى',
      ],
    },
    {
      titleEn: 'Meitra Hospital, Calicut',
      titleAr: 'مستشفى ميترا، كاليكوت',
      categoryEn: 'Orthopaedics & spine',
      categoryAr: 'العظام والعمود الفقري',
      accreditationEn: 'Paperless hospital (verify JCI status with the hospital)',
      accreditationAr: 'مستشفى رقمي بالكامل (يمكن التحقق من اعتماد JCI لدى المستشفى)',
      factsEn: 'Robotic joint replacement and spine surgery',
      factsAr: 'استبدال المفاصل وجراحة العمود الفقري بالروبوت',
      highlightsEn: [
        'Robotic-assisted knee and hip replacement',
        'Implant brand, model and batch number on the hospital invoice',
        'On-site physiotherapy and rehabilitation',
      ],
      highlightsAr: [
        'استبدال الركبة والورك بمساعدة الروبوت',
        'ماركة الغرسة وطرازها ورقم تشغيلتها على فاتورة المستشفى',
        'علاج طبيعي وتأهيل داخل المستشفى',
      ],
    },
    {
      titleEn: 'Kottakkal',
      titleAr: 'كوتاكال',
      categoryEn: 'Ayurveda & Panchakarma',
      categoryAr: 'الأيورفيدا والبانشاكارما',
      accreditationEn: 'Green Leaf classified centres (verify with the centre)',
      accreditationAr: 'مراكز مصنفة بالورقة الخضراء (يمكن التحقق لدى المركز)',
      factsEn: 'Residential Ayurveda programmes, 14–28 days',
      factsAr: 'برامج أيورفيدا إقامية لمدة ١٤ إلى ٢٨ يوماً',
      highlightsEn: [
        'Panchakarma and post-stroke rehabilitation by BAMS physicians',
        'Medicated oils prepared at the centre’s own pharmacy',
        'Companion accommodation nearby',
      ],
      highlightsAr: [
        'بانشاكارما وإعادة تأهيل بعد السكتة الدماغية بإشراف أطباء BAMS',
        'زيوت وأدوية عشبية تُعد في صيدلية المركز نفسه',
        'سكن للمرافقين بالجوار',
      ],
    },
  ];

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <div className="container-site">
        {/* Header */}
        <div className="mb-10 max-w-2xl space-y-4">
          <span className="eyebrow block">{isRtl ? 'المراكز الشريكة' : 'Partner centres'}</span>
          <h1 className="type-hero">
            {isRtl ? 'المستشفيات الشريكة في كيرلا.' : 'Partner hospitals in Kerala.'}
          </h1>
          <p className="copy">
            {isRtl
              ? 'الاعتماد والبرامج والمرافق في كل مستشفى أو مركز أيورفيدا شريك.'
              : 'Accreditation, programmes and facilities at each partner hospital and Ayurveda centre.'}
          </p>
        </div>

        {/* Centres */}
        <div className="divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25">
          {centres.map((study, idx) => {
            const title = isRtl ? study.titleAr : study.titleEn;
            const category = isRtl ? study.categoryAr : study.categoryEn;
            const accreditation = isRtl ? study.accreditationAr : study.accreditationEn;
            const facts = isRtl ? study.factsAr : study.factsEn;
            const highlights = isRtl ? study.highlightsAr : study.highlightsEn;

            return (
              <article
                key={idx}
                className="grid grid-cols-1 gap-x-10 gap-y-4 py-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
                dir={isRtl ? 'rtl' : 'ltr'}
              >
                <div className="space-y-2">
                  <span className="eyebrow block">{category}</span>
                  <h2 className="type-h3">{title}</h2>
                  <p className="text-sm leading-relaxed text-[#4A5C52]">{facts}</p>
                  <p className="text-xs text-[#5D6B64]">{accreditation}</p>
                </div>

                <div className="space-y-4">
                  <ul className="divide-y divide-dotted divide-[#1B4332]/25 text-sm leading-relaxed text-[#3D4A43]">
                    {highlights.map((h, i) => (
                      <li key={i} className="py-2.5">{h}</li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(isRtl ? `مرحباً علاج في كيرلا، أود الاستفسار عن العلاج في: ${title}` : `Hello TreatInKerala, I would like to inquire about treatment at: ${title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{isRtl ? 'اسأل عن هذا المركز' : 'Ask about this centre'}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* One action */}
        <div className="mt-16 max-w-3xl space-y-5 border-t border-dotted border-[#1B4332]/25 pt-10">
          <h2 className="type-title">
            {isRtl ? 'اطلب تقديراً طبياً.' : 'Request a clinical estimate.'}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#4A5C52]">
            {isRtl
              ? 'ننسق عرض تقاريرك على رؤساء الأقسام في هذه المراكز للحصول على خطة علاجية واضحة.'
              : 'We route your reports to the clinical heads at these hospitals for a written treatment plan.'}
          </p>
          <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:gap-7">
            <Link
              href="/get-estimate"
              className="btn-primary min-h-12 px-7 py-3.5 text-base"
            >
              {isRtl ? 'اطلب تقدير التكلفة' : 'Request an estimate'}
            </Link>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isRtl ? 'تواصل مع منسق' : 'Message a coordinator'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
