import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { ShieldAlert, Award, PlaneTakeoff, Info, Landmark } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

import { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return buildPageMetadata({
    locale,
    path: '/terms',
    title: isAr ? 'شروط الخدمة | علاج في كيرلا' : 'Terms of Service | TreatInKerala',
    description: isAr
      ? 'اقرأ شروط وأحكام استخدام موقع علاج في كيرلا ودورنا كمنسقين للخدمات الطبية واللوجستية.'
      : 'Read TreatInKerala\'s terms of service defining our medical coordination, concierge, and patient support parameters.',
  });
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const content = isRtl ? {
    title: 'شروط الخدمة',
    subtitle: 'آخر تحديث: ديسمبر ٢٠٢٦',
    intro: 'يرجى قراءة شروط الخدمة هذه بعناية. باستخدامك لموقع علاج في كيرلا وطلب تقدير التكلفة، فإنك توافق على الالتزام بهذه الشروط والأحكام.',
    sections: [
      {
        title: '١. دور علاج في كيرلا كمنسق طبي',
        icon: Award,
        text: 'علاج في كيرلا هي شركة تنسيق وخدمات لوجستية (كونسيرج) لتسهيل السياحة العلاجية في كيرلا، الهند. نحن لسنا جهة طبية ولا نقدم استشارات طبية أو تشخيصات أو علاجات سريرية بأنفسنا. جميع الإجراءات الطبية يتم توفيرها وإدارتها من قبل المستشفيات والجهات المرخصة الشريكة.'
      },
      {
        title: '٢. دقة تقديرات التكلفة والأسعار',
        icon: Info,
        text: 'التقديرات والأسعار المعروضة على الموقع أو المرسلة كتقدير أولي هي تكاليف استرشادية مبنية على الحالات القياسية ومتوسط الأسعار لدى المستشفيات. التكلفة النهائية والبروتوكول العلاجي يتم تحديدهما واعتمادهما من قبل الأطباء المعالجين في المستشفى بعد وصول المريض وإجراء الفحوصات اللازمة.'
      },
      {
        title: '٣. الدفع والتعامل المالي الشفاف',
        icon: Landmark,
        text: 'يلتزم المريض بدفع تكاليف العلاج الطبي وغرفة الإقامة مباشرة إلى المستشفى المعالج وفقاً لسياسات الدفع الخاصة بهم وبدون أي رسوم مخفية على فواتير المستشفى. أما خدمات التنسيق والكونسيرج (الاستقبال، المترجم، تنسيق خطاب التأشيرة، حجوزات الإقامة) فتُقدَّم مقابل رسوم باقة واضحة يتم الاتفاق عليها مسبقاً كتابياً قبل السفر.'
      },
      {
        title: '٤. الخدمات اللوجستية والسفر',
        icon: PlaneTakeoff,
        text: 'تسهل علاج في كيرلا خدمات حجز السكن الخارجي والنقل المحلي بناءً على تفضيلاتك. نحن نختار شركاء ذوي موثوقية عالية، إلا أننا لا نتحمل المسؤولية القانونية عن أي تأخير في الرحلات الجوية أو مشاكل تتعلق بإصدار التأشيرات أو ظروف خارجة عن إرادتنا.'
      },
      {
        title: '٥. المسؤولية القانونية',
        icon: ShieldAlert,
        text: 'القرارات المتعلقة بنوع العلاج واختيار المستشفى والأطباء هي مسؤولية المريض بالكامل. لا تتحمل علاج في كيرلا المسؤولية عن أي مضاعفات طبية أو نتائج علاجية أو خلافات تنشأ بين المريض والمستشفى المعالج.'
      }
    ],
    footer: 'لأي استفسارات قانونية أو توضيحات إضافية حول شروط الخدمة، يرجى التواصل معنا.'
  } : {
    title: 'Terms of Service',
    subtitle: 'Last Updated: December 2026',
    intro: 'Please read these Terms of Service carefully. By using the TreatInKerala website, submitting an estimate request, or engaging our concierge services, you agree to comply with and be bound by the following terms.',
    sections: [
      {
        title: '1. TreatInKerala as a Facilitator',
        icon: Award,
        text: 'TreatInKerala is a medical tourism facilitator and logistics concierge company. We are NOT healthcare providers, and we do not provide clinical diagnoses, treatments, or medical advice. All medical procedures and care are provided independently by our licensed partner hospitals and clinics in Kerala.'
      },
      {
        title: '2. Cost Estimates & Financial Disclaimers',
        icon: Info,
        text: 'All pricing ranges and estimates displayed on the website or shared via preliminary quotes are indicative and standard-use calculations. The exact final pricing is determined exclusively by the treating hospital, specialists, and surgical teams after clinical examination and in-person diagnostics.'
      },
      {
        title: '3. Direct Hospital Payments',
        icon: Landmark,
        text: 'Patients pay all clinical and hospital room bills directly to the treating hospital against its official invoice, with no hidden markups from TreatInKerala. Coordination and concierge services (airport transfers, interpretation, visa invitation letter coordination, accommodation bookings) are billed transparently under an upfront package fee agreed in writing before travel.'
      },
      {
        title: '4. Travel, Accommodation, & Visas',
        icon: PlaneTakeoff,
        text: 'TreatInKerala assists patients with local accommodation selection, visa invitation letters, and airport transfers. While we select reliable local hospitality partners, TreatInKerala is not legally responsible for visa delays, flight issues, or guest-house operational disputes.'
      },
      {
        title: '5. Limitation of Clinical Liability',
        icon: ShieldAlert,
        text: 'All decisions regarding medical treatment, surgery choices, and doctor selections are the sole responsibility of the patient. TreatInKerala holds no liability for surgical outcomes, clinical complications, or treatment disputes that may arise between the patient and the hospital.'
      }
    ],
    footer: 'For any legal inquiries or clarifications regarding these terms, please contact our support team.'
  };

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container-site">
        <div className="max-w-3xl space-y-10">
          {/* Header */}
          <div className="max-w-2xl space-y-4">
            <span className="eyebrow block">{content.subtitle}</span>
            <h1 className="type-hero">{content.title}</h1>
            <p className="copy">{content.intro}</p>
          </div>

          {/* Sections */}
          <div className="divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25">
            {content.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2 py-6">
                <h2 className="type-h4">{sec.title}</h2>
                <p className="text-sm leading-relaxed text-[#4A5C52] sm:text-base">{sec.text}</p>
              </section>
            ))}
          </div>

          <p className="text-sm text-[#5D6B64]">
            {content.footer}{' '}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 hover:decoration-[#1B4332]"
            >
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
