import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, Globe } from 'lucide-react';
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
    path: '/privacy',
    title: isAr ? 'سياسة الخصوصية | علاج في كيرلا' : 'Privacy Policy | TreatInKerala',
    description: isAr
      ? 'تعرف على سياسة الخصوصية الخاصة بعلاج في كيرلا وكيفية حماية بياناتك الطبية والشخصية وسريتها.'
      : 'Review TreatInKerala\'s privacy policy to understand how we protect and manage your personal details and medical records.',
  });
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const content = isRtl ? {
    title: 'سياسة الخصوصية',
    subtitle: 'آخر تحديث: ديسمبر ٢٠٢٦',
    intro: 'في علاج في كيرلا، نلتزم بحماية خصوصيتك وسرية بياناتك الطبية والشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك عند استخدام نموذج التقدير والخدمات التابعة لنا.',
    sections: [
      {
        title: '١. المعلومات التي نجمعها',
        icon: FileText,
        text: 'نقوم بجمع المعلومات الحيوية لتقديم تقدير دقيق لتكلفة العلاج والترتيب لرحلتك، مثل: الاسم الكامل، الدولة، العمر، الجنس، رقم واتساب، البريد الإلكتروني، والتقارير الطبية/الأشعة التي تشاركها معنا.'
      },
      {
        title: '٢. كيف نستخدم معلوماتك',
        icon: Eye,
        text: 'تُستخدم معلوماتك الشخصية والطبية حصراً لتزويدك بتقديرات تكاليف علاج دقيقة، واستشارة أطباء المستشفيات الشريكة، وتسهيل حجز الإقامة والنقل، وخدمات المترجم الطبي.'
      },
      {
        title: '٣. سرية البيانات وأمنها',
        icon: Lock,
        text: 'بياناتك الطبية والشخصية مشفرة وآمنة تماماً. لن نقوم أبداً ببيع أو مشاركة بياناتك مع أي طرف ثالث لأغراض تجارية. تتم مشاركتها فقط مع المستشفيات والجهات الطبية المعتمدة التي تختارها لعلاجك.'
      },
      {
        title: '٤. الامتثال للأنظمة والخصوصية الدولية',
        icon: ShieldCheck,
        text: 'نتخذ الإجراءات اللازمة للامتثال لقوانين حماية البيانات بما فيها قانون حماية البيانات الشخصية الرقمية (DPDP) لعام 2023 في الهند والمبادئ التوجيهية العامة لحماية البيانات (GDPR) للمرضى القادمين من أوروبا والشرق الأوسط.'
      },
      {
        title: '٥. التواصل والتحكم',
        icon: Globe,
        text: `بتقديمك لبياناتك، فإنك توافق على تواصل منسقينا معك عبر واتساب أو البريد الإلكتروني لمناقشة خطتك العلاجية. يمكنك طلب حذف أو تعديل بياناتك في أي وقت بالتواصل معنا على ${SITE_CONFIG.email}.`
      }
    ],
    footer: 'إذا كانت لديك أي استفسارات حول سياسة الخصوصية الخاصة بنا، يرجى التواصل مع فريق الخصوصية لدينا.'
  } : {
    title: 'Privacy Policy',
    subtitle: 'Last Updated: December 2026',
    intro: 'At TreatInKerala, we are committed to protecting your privacy and the confidentiality of your medical and personal details. This policy describes how we collect, use, and safeguard your information when using our estimate forms and concierge services.',
    sections: [
      {
        title: '1. Information We Collect',
        icon: FileText,
        text: 'We collect information crucial for preparing an accurate medical estimate and travel itinerary, including: full name, country/nationality, age, gender, WhatsApp number, email address, and any medical files or prescriptions you share.'
      },
      {
        title: '2. How We Use Your Data',
        icon: Eye,
        text: 'Your medical and personal information is used exclusively to generate customized treatment quotes, consult with doctors at our partner facilities, coordinate local accommodation, and organize transport/translator services.'
      },
      {
        title: '3. Data Confidentiality & Security',
        icon: Lock,
        text: 'Your sensitive health records and details are secure. We do not sell, trade, or share your data with third-party advertisers. It is strictly shared with accredited clinical partners and hospitals you select for your care.'
      },
      {
        title: '4. Legal Framework Compliance',
        icon: ShieldCheck,
        text: 'We structure our processing to respect privacy guidelines, including the Digital Personal Data Protection (DPDP) Act 2023 of India, and GDPR principles for European or Middle-Eastern international travellers.'
      },
      {
        title: '5. Consent & Your Rights',
        icon: Globe,
        text: `By submitting your request, you consent to our medical coordinator reaching out via WhatsApp or email. You hold the right to review, update, or request deletion of your records by contacting us at ${SITE_CONFIG.email}.`
      }
    ],
    footer: 'For any questions or concerns regarding this policy, please reach out to our privacy compliance officer.'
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
