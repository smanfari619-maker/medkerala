import React from 'react';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import { Link } from '@/i18n/routing';
import PremiumImage from '@/components/ui/PremiumImage';
import { getFAQSchema } from '@/lib/schemas';
import TreatmentCostCarousel from '@/components/home/TreatmentCostCarousel';
import HowItWorksStepper from '@/components/home/HowItWorksStepper';
import HeroVideo from '@/components/home/HeroVideo';
import ContactCta from '@/components/common/ContactCta';
import { SITE_CONFIG } from '@/lib/config';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';

  const title = isAr
    ? 'العلاج في كيرلا والسياحة العلاجية | مستشفيات JCI معتمدة'
    : 'Treatment in Kerala | JCI Hospitals & Costs | TreatInKerala';

  const description = isAr
    ? 'تربطك علاج في كيرلا بأفضل مستشفيات كيرلا المعتمدة دولياً، وكبار الجراحين، ومراكز الأيورفيدا الأصلية. خدمات استقبال وتنسيق طبي وتأشيرات بتسعير واضح وفوترة مباشرة للمستشفى.'
    : 'TreatInKerala connects international patients to Kerala\'s best JCI-accredited hospitals, renowned surgeons, and authentic Ayurveda centres. Direct hospital billing with transparent concierge fees.';

  return buildPageMetadata({
    locale,
    path: '',
    title,
    description,
    exactTitle: true,
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tFAQ = await getTranslations({ locale, namespace: 'FAQ' });

  const isRtl = locale === 'ar';


  const faqKeys = [1, 2, 3, 4, 5];

  const partnerHospitals = [
    { name: 'Aster MIMS' },
    { name: 'Baby Memorial Hospital' },
    { name: 'Meitra Hospital' },
    { name: 'VPS Lakeshore' },
    { name: 'KIMS Health' },
  ];

  const faqs = faqKeys.map((key) => ({
    q: tFAQ(`q${key}`),
    a: tFAQ(`a${key}`),
  }));
  const faqSchema = getFAQSchema(faqs);

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-[#FAF7F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ─── 1. HERO: FULL-SCREEN VIDEO, EDITORIAL COPY ─────────────────────── */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0A1711]">
        <HeroVideo />

        {/* Scrims: top for the transparent nav, sides + bottom for the copy */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#06120C]/75 via-[#06120C]/28 to-transparent sm:h-44" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#06120C]/75 via-[#06120C]/18 to-transparent sm:via-[#06120C]/16" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#06120C]/90 via-[#06120C]/35 to-transparent sm:h-2/3 sm:via-[#06120C]/32" />

        <div className="relative z-10 container-site pb-12 pt-32 sm:pb-14 sm:pt-36 lg:pb-16 lg:pt-40">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-lg space-y-3.5 text-start sm:space-y-4">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6C78A] sm:text-xs">
                {isRtl
                  ? 'مستشفيات JCI و NABH · أيورفيدا أصيلة'
                  : 'JCI & NABH Hospitals · Authentic Ayurveda'}
              </p>

              <h1 className="type-hero text-white">
                {isRtl ? 'العلاج في كيرلا.' : 'Treatment in Kerala.'}
              </h1>

              <p className="lead max-w-md text-white/85">
                {isRtl
                  ? 'وفّر 60–80% في مستشفيات معتمدة مع منسق يتحدث العربية، وفاتورة مباشرة من المستشفى، وخطة مكتوبة خلال 24 ساعة.'
                  : 'Save 60–80% at accredited hospitals with an Arabic-speaking coordinator, direct hospital billing, and a written plan in 24 hours.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1.5 sm:pt-2">
                <Link
                  href="/get-estimate"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FAF7F2] px-6 py-3 text-sm font-semibold text-[#1B4332] transition-all hover:bg-white hover:shadow-lg"
                >
                  <span>{isRtl ? 'احصل على تقدير مجاني' : 'Get Free Estimate'}</span>
                  {isRtl ? (
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </Link>

                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(
                    isRtl
                      ? 'مرحباً علاج في كيرلا، أود الاستفسار عن خطة العلاج والتكاليف.'
                      : 'Hello TreatInKerala, I would like a treatment plan and cost estimate.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-[#06120C]/25 px-5 py-3 text-sm font-medium text-white backdrop-blur-xs transition-all hover:border-white/55 hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>{isRtl ? 'واتساب المنسق' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>

            <div className="hidden lg:flex flex-col items-end gap-3 text-end text-xs text-white/70">
              <div className="flex items-center gap-3 font-medium tracking-wide">
                <span>{isRtl ? 'خطة خلال 24 ساعة' : '24h written plan'}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>{isRtl ? 'فاتورة مباشرة' : 'Direct billing'}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>EN / العربية</span>
              </div>
              <a
                href="#handled-title"
                className="text-[11px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-white"
              >
                {isRtl ? 'مرر للاستكشاف ↓' : 'Scroll to explore ↓'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Accredited hospital network — quiet cream strip */}
      <div className="border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] py-4">
        <div className="container-site flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
          <span className="eyebrow shrink-0">
            {isRtl ? 'المستشفيات الشريكة المعتمدة' : 'Accredited Hospital Network'}
          </span>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 text-sm text-[#1B4332]/75">
            {partnerHospitals.map((h, i) => (
              <React.Fragment key={h.name}>
                {i > 0 && <span aria-hidden="true" className="text-[#1B4332]/20">·</span>}
                <span>{h.name}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* What we handle — four flat tonal panels, one label each */}
      <section aria-labelledby="handled-title" className="border-b border-dotted border-[#1B4332]/25">
        <div className="container-site section-y-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="handled-title" className="type-title max-w-md">
              {isRtl ? 'ما نتولاه.' : 'What we handle.'}
            </h2>
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
            >
              {isRtl ? 'كل الخدمات' : 'All services'}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 border-s border-t border-dotted border-[#1B4332]/25 lg:grid-cols-4">
            {[
              { href: '/hospitals', labelEn: 'Hospitals', labelAr: 'المستشفيات', tone: 'bg-[#CFDDC9]' },
              { href: '/treatments', labelEn: 'Treatments', labelAr: 'العلاجات', tone: 'bg-[#E3D2B8]' },
              { href: '/get-estimate', labelEn: 'Estimates', labelAr: 'التقديرات', tone: 'bg-[#E2C6BA]' },
              { href: '/packages', labelEn: 'Travel & stay', labelAr: 'السفر والإقامة', tone: 'bg-[#C9D5DA]' },
            ].map((tile) => (
              <Link
                key={tile.href}
                href={tile.href}
                className={`${tile.tone} flex min-h-[8.5rem] items-end border-e border-b border-dotted border-[#1B4332]/25 p-5 text-[#1B4332] transition-colors hover:brightness-[0.97] sm:min-h-[11rem] sm:p-6 lg:min-h-[13rem]`}
              >
                <span className="font-display text-[1.25rem] font-medium leading-tight tracking-[-0.01em] sm:text-[1.5rem]">
                  {isRtl ? tile.labelAr : tile.labelEn}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-4 text-xs text-[#5D6B64]">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-1 w-1 rounded-full bg-[#8C6D37]/60" />
              <span className="h-1 w-1 rounded-full bg-[#8C6D37]/60" />
              <span className="h-1 w-1 rounded-full bg-[#8C6D37]/60" />
            </span>
            <span>{isRtl ? 'التأشيرات والاستقبال من المطار والفنادق.' : 'Also visas, airport pickup and hotels.'}</span>
          </div>
        </div>
      </section>

      {/* ─── 2. TOP PROCEDURES & TRANSPARENT SAVINGS ───────────────────────── */}
      <TreatmentCostCarousel />

      {/* ─── 3. WHY KERALA: WHITE TEXT PANEL, OPEN IMAGE ───────────────────── */}
      <section aria-labelledby="why-kerala-title" className="section-y border-b border-dotted border-[#1B4332]/25 bg-white">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
            <div className="max-w-xl space-y-5 text-start">
              <span className="eyebrow">
                {isRtl ? 'لماذا يختار المرضى كيرلا؟' : 'Why patients choose Kerala'}
              </span>

              <h2 id="why-kerala-title" className="type-title">
                {isRtl
                  ? 'جراحة عالمية بتكلفة أقل ٦٠–٨٠٪.'
                  : 'World-class surgery at 60–80% lower cost.'}
              </h2>

              <p className="copy max-w-lg">
                {isRtl
                  ? 'مستشفيات معتمدة من JCI وNABH، وأطباء مدرّبون في الغرب، والأيورفيدا — في مكان واحد.'
                  : 'JCI and NABH accredited hospitals, western-trained consultants, and Ayurveda — in one place.'}
              </p>

              <Link
                href="/why-kerala"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
              >
                {isRtl ? 'المزيد عن الرعاية في كيرلا' : 'More about care in Kerala'}
              </Link>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <PremiumImage
                src="/images/kerala_hero_bg.png"
                alt={isRtl ? 'مياه كيرلا الخلفية' : 'Kerala backwaters'}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-dotted border-[#1B4332]/25 pt-8 sm:grid-cols-3 sm:gap-0">
            <div className="sm:pe-6">
              <dt className="text-sm font-semibold text-[#1B4332]">
                {isRtl ? 'أوقات انتظار قصيرة' : 'Short waiting times'}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'جراحات اختيارية في مراكز تخصصية بتقنيات روبوتية وقسطرة.'
                  : 'Elective surgery at tertiary centres with robotic and catheterisation facilities.'}
              </dd>
            </div>

            <div className="sm:border-s sm:border-dotted sm:border-[#1B4332]/25 sm:px-6">
              <dt className="text-sm font-semibold text-[#1B4332]">
                {isRtl ? 'أسعار المستشفى مباشرة' : 'Direct hospital rates'}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'تدفع للمستشفى مباشرة؛ وتُحدَّد رسوم التنسيق بوضوح مسبقاً.'
                  : 'You pay the hospital directly; coordination fees are quoted upfront.'}
              </dd>
            </div>

            <div className="sm:border-s sm:border-dotted sm:border-[#1B4332]/25 sm:px-6">
              <dt className="text-sm font-semibold text-[#1B4332]">
                {isRtl ? 'منسق يتحدث العربية' : 'Arabic-speaking liaison'}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#4A5C52]">
                {isRtl
                  ? 'استقبال من المطار ومساعدة في التأشيرة ومرافقة خلال الإقامة.'
                  : 'Airport pickup, visa help and bedside support throughout your stay.'}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ─── 4. HOW IT WORKS: STREAMLINED 3-STEP JOURNEY ──────────────────── */}
      <HowItWorksStepper />

      {/* ─── 6. FAQ: SPLIT, DOTTED RULES ──────────────────────────────────── */}
      <section className="section-y border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2]">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="space-y-3 lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">
              {isRtl ? 'الأسئلة الشائعة' : 'FAQ'}
            </span>
            <h2 className="type-title max-w-sm">
              {isRtl ? 'إجابات واضحة لاستفساراتك.' : 'Clear answers.'}
            </h2>
          </div>

          <div className="border-t border-dotted border-[#1B4332]/25">
            {faqKeys.map((key) => (
              <details
                key={key}
                className="group border-b border-dotted border-[#1B4332]/25 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 focus:outline-hidden">
                  <h3 className="type-h4 text-start transition-colors group-hover:text-[#2D6A4F]">
                    {tFAQ(`q${key}`)}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="relative mt-1 h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#1B4332]" />
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#1B4332]" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 pe-8 text-sm leading-relaxed text-[#4A5C52] text-start">
                  {tFAQ(`a${key}`)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. FINAL CTA: ONE LINE, ONE ACTION ─────────────────────────────── */}
      <section className="bg-[#1B4332] text-white section-y">
        <div className="container-site">
          <div className="max-w-3xl space-y-6">
            <h2 className="type-title text-white">
              {isRtl ? 'تحدث مع منسق طبي.' : 'Talk to a medical coordinator.'}
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {isRtl
                ? 'ننسق عرض تقاريرك على المستشفيات الشريكة ونرسل خطة علاجية واضحة.'
                : 'We share your reports with partner hospitals and send a written treatment plan.'}
            </p>

            <div className="pt-1">
              <ContactCta
                locale={locale}
                tone="dark"
                topic="Bottom Ready to Heal CTA"
                waMessage={isRtl
                  ? 'مرحباً، أود استشارة منسق طبي حول خطة العلاج.'
                  : 'Hello, I would like to consult with a medical coordinator regarding my treatment plan.'}
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
