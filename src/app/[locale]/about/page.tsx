import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import ContactCta from '@/components/common/ContactCta';
import { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schemas';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/about',
    title: isAr ? 'من نحن | قصة علاج في كيرلا' : 'About Us | Our Story & Founder | TreatInKerala',
    description: isAr
      ? 'تعرف على قصة تأسيس علاج في كيرلا في عام 2026 على يد سلمان أبو، ورسالتنا لتقديم رعاية صحية عالمية في الهند بتكلفة عادلة.'
      : 'Read the story of TreatInKerala, founded in 2026 by Salman Abu to connect patients worldwide with affordable, world-class medical treatments in Kerala.',
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const values = [
    {
      titleEn: 'Patient-first care',
      titleAr: 'المريض أولاً',
      descEn: 'We handle the logistics of medical travel so you can focus on getting better.',
      descAr: 'نتولى ترتيبات السفر الطبي لتتفرغ أنت للشفاء.',
    },
    {
      titleEn: 'Verified accreditation',
      titleAr: 'اعتماد موثّق',
      descEn: 'We list each hospital’s accreditation as it publishes it, so you can check it with the accrediting body.',
      descAr: 'نذكر اعتماد كل مستشفى كما تعلنه، لتتحقق منه لدى الجهة المانحة.',
    },
    {
      titleEn: 'Direct hospital billing',
      titleAr: 'فوترة مباشرة من المستشفى',
      descEn: 'You pay the hospital against its own itemised invoice. Optional coordination packages are quoted upfront before travel.',
      descAr: 'تدفع للمستشفى مقابل فاتورته المفصلة. وتُحدَّد رسوم باقات التنسيق الاختيارية بوضوح قبل السفر.',
    },
  ];

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'من نحن' : 'About Us', url: `https://www.treatinkerala.com/${locale}/about` },
  ]);

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="container-site">
        {/* Header */}
        <div className="mb-12 max-w-3xl space-y-4">
          <span className="eyebrow">{isRtl ? 'قصتنا' : 'Our story'}</span>
          <h1 className="type-hero">
            {isRtl ? 'رعاية صحية عالمية بتكلفة عادلة' : 'Making world-class healthcare affordable'}
          </h1>
          <p className="copy max-w-2xl">
            {isRtl
              ? 'تأسست علاج في كيرلا في 2026 في كاليكوت، في العام الذي أطلقت فيه حكومة كيرلا مهمة السياحة الطبية.'
              : 'TreatInKerala was founded in 2026 in Calicut, the year the Government of Kerala launched its Medical Value Travel mission.'}
          </p>
        </div>

        {/* Founder */}
        <div className="grid gap-10 border-t border-dotted border-[#1B4332]/25 pt-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="space-y-2">
            <h2 className="type-title">Salman Abu</h2>
            <p className="eyebrow">{isRtl ? 'المؤسس والمدير التنفيذي' : 'Founder and CEO'}</p>
          </div>

          <div className="max-w-2xl space-y-5">
            <span className="eyebrow">
              {isRtl ? 'كلمة المؤسس' : 'A message from the founder'}
            </span>
            <p className="copy">
              {isRtl
                ? 'أسس سلمان أبو الشركة ليتمكن كل مريض من الحصول على أفضل رعاية دون إنفاق مدخرات حياته. السفر للعلاج مرهق للمرضى وعائلاتهم، لذلك بنينا نموذج تنسيق شفاف يجمع بين الفوترة المباشرة للمستشفى وباقات كونسيرج واضحة مسبقاً للتأشيرات والإقامة والترجمة والمرافقة.'
                : 'Salman Abu founded the company so that everyone can reach good medical care without draining their savings. Travel for treatment is stressful for patients and families, so we built a transparent coordination model pairing direct hospital billing with upfront concierge packages for visas, stays, interpreters and support.'}
            </p>
            <p className="text-sm font-semibold text-[#8C6D37]">
              {isRtl ? 'ملتزمون بخدمتك.' : 'Committed to your care.'}
            </p>
          </div>
        </div>

        {/* Leadership / Coordination */}
        <div className="mt-12 grid gap-10 border-t border-dotted border-[#1B4332]/25 pt-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="space-y-2">
            <h2 className="type-title">Muhsina TP</h2>
            <p className="eyebrow">{isRtl ? 'كبيرة المنسقين الطبيين' : 'Chief Medical Coordinator'}</p>
          </div>

          <div className="max-w-2xl space-y-4">
            <span className="eyebrow">
              {isRtl ? 'قيادة التنسيق والمحتوى' : 'Patient coordination lead'}
            </span>
            <p className="copy">
              {isRtl
                ? 'تقود محسنة تي بي عمليات تنسيق المرضى الدوليين والتواصل مع المستشفيات الشريكة وإعداد الأدلة التوضيحية على الموقع. يعمل فريق التنسيق كحلقة وصل لوجستية وتنظيمية، ولا يقدم تشخيصاً أو علاجاً طبياً بدلاً من الأطباء المرخصين في المستشفيات.'
                : 'Muhsina TP leads international patient coordination, partner hospital communication, and editorial planning guides across TreatInKerala. Our coordination desk acts as a logistics and facilitation partner — clinical diagnosis and treatment advice are provided exclusively by licensed physicians at partner hospitals.'}
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16 space-y-8">
          <h2 className="type-title max-w-xl">
            {isRtl ? 'ما نقوم به.' : 'How we work.'}
          </h2>

          <ul className="grid grid-cols-1 gap-8 border-t border-dotted border-[#1B4332]/25 pt-8 sm:grid-cols-3 sm:gap-0">
            {values.map((val, idx) => (
              <li
                key={idx}
                className={`${idx > 0 ? 'sm:border-s sm:border-dotted sm:border-[#1B4332]/25 sm:ps-6' : ''} ${idx < 2 ? 'sm:pe-6' : ''}`}
              >
                <h3 className="type-h4">{isRtl ? val.titleAr : val.titleEn}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5C52]">
                  {isRtl ? val.descAr : val.descEn}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* One action */}
        <div className="mt-16 max-w-3xl space-y-5 border-t border-dotted border-[#1B4332]/25 pt-10">
          <h2 className="type-title">
            {isRtl ? 'تحدث مع منسق طبي.' : 'Talk to a medical coordinator.'}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#4A5C52]">
            {isRtl
              ? 'ننسق عرض تقاريرك على المستشفيات الشريكة ونرسل خطة علاجية واضحة.'
              : 'We share your reports with partner hospitals and send a written treatment plan.'}
          </p>
          <ContactCta
            locale={locale}
            topic="About: Talk to a Coordinator"
            waMessage={isRtl
              ? 'مرحباً، أود استشارة منسق طبي حول العلاج في كيرلا.'
              : 'Hello, I would like to consult a medical coordinator about treatment in Kerala.'}
          />
        </div>
      </div>
    </div>
  );
}
