import { setRequestLocale } from 'next-intl/server';
import React from 'react';
import { Link } from '@/i18n/routing';
import type { Metadata } from 'next';
import PremiumImage from '@/components/ui/PremiumImage';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getMedicalWebPageSchema } from '@/lib/schemas';
import {
  Leaf,
  Heart,
  Droplets,
  Wind,
  Sun,
  Sparkles,
} from 'lucide-react';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  const title = isAr
    ? 'علاج الأيورفيدا في كيرلا | بانشاكارما وشيروداهارا'
    : 'Ayurveda Treatment in Kerala | Panchakarma & Shirodhara';
  const description = isAr
    ? 'اكتشف قوة طب الأيورفيدا الأصيل في كيرلا. برامج بانشاكارما، شيروداهارا، وعلاجات التطهير والتجديد في أفضل المراكز الأيورفيدية في كالكوت وكيرلا.'
    : 'Discover authentic Ayurveda healing in Kerala — Panchakarma detox, Shirodhara, herbal therapies and holistic wellness programmes coordinated by TreatInKerala from Calicut.';

  return buildPageMetadata({
    locale,
    path: '/ayurveda',
    title,
    description,
    images: [
      {
        url: 'https://www.treatinkerala.com/images/ayurveda_treatment_hero-1024.webp',
        width: 1024,
        height: 1024,
        alt: title,
      },
    ],
  });
}

interface AyurvedaTreatmentItem {
  icon: React.ComponentType<{ className?: string }>;
  image?: string;
  link?: string;
  en: { name: string; tagline: string; desc: string };
  ar: { name: string; tagline: string; desc: string };
  duration: string;
  cost: string;
}

const treatments: AyurvedaTreatmentItem[] = [
  {
    icon: Droplets,
    image: '/images/ayurveda_panchakarma.png',
    link: '/treatments/panchakarma-detox',
    en: { name: 'Panchakarma', tagline: 'The Ultimate Detox', desc: 'A 7–28 day comprehensive detoxification programme that eliminates deep-rooted toxins, restores dosha balance and rejuvenates the entire system. Ideal for chronic conditions and complete body reset.' },
    ar: { name: 'بانشاكارما', tagline: 'برنامج التطهير الشامل', desc: 'برنامج تطهير شامل لمدة 7 إلى 28 يوماً يزيل السموم العميقة ويستعيد التوازن الكامل للجسم. مثالي للحالات المزمنة وإعادة تنشيط الجسم بالكامل.' },
    duration: '7–28 days',
    cost: 'From $800',
  },
  {
    icon: Wind,
    image: '/images/ayurveda_shirodhara.png',
    link: '/treatments/shirodhara-mental-wellness',
    en: { name: 'Shirodhara', tagline: 'Mind & Stress Therapy', desc: 'A continuous stream of warm medicated oil is gently poured on the forehead in a steady rhythmic flow. Profoundly relaxes the nervous system and treats insomnia, anxiety and migraines.' },
    ar: { name: 'شيروداهارا', tagline: 'علاج التوتر والعقل', desc: 'تدفق مستمر من الزيت الدافئ المُعطّر على الجبهة بإيقاع منتظم. يريح الجهاز العصبي ويعالج الأرق والقلق والصداع النصفي.' },
    duration: '45–60 min/session',
    cost: 'From $40/session',
  },
  {
    icon: Sun,
    image: '/images/ayurveda_abhyanga.png',
    en: { name: 'Abhyanga', tagline: 'Full Body Oil Massage', desc: 'A synchronised full-body herbal oil massage performed by two therapists. Nourishes skin, improves blood circulation, calms the nervous system and is traditionally done daily during Panchakarma.' },
    ar: { name: 'أبهيانغا', tagline: 'تدليك الجسم الكامل بالزيوت', desc: 'تدليك متزامن لكامل الجسم بالزيوت العشبية يُنفَّذ من قِبل معالجَين. يغذي البشرة، يحسّن الدورة الدموية، ويهدئ الجهاز العصبي.' },
    duration: '60–90 min',
    cost: 'From $30/session',
  },
  {
    icon: Leaf,
    image: '/images/ayurveda_kizhi.png',
    link: '/treatments/spine-joint-ayurveda',
    en: { name: 'Kizhi (Elakizhi)', tagline: 'Herbal Poultice Therapy', desc: 'Medicated herbal leaves or powders are tied in muslin boluses and applied over the body after dipping in warm herbal oil. Highly effective for arthritis, joint pain and musculoskeletal disorders.' },
    ar: { name: 'كيزي (إيلاكيزي)', tagline: 'العلاج بكمادات الأعشاب', desc: 'أوراق وأعشاب طبية مُحكمة في كمادات قماشية تُطبَّق على الجسم بعد تدفئتها بزيت عشبي. فعّالة جداً للمفاصل والتهاب المفاصل والاضطرابات العضلية الهيكلية.' },
    duration: '45–60 min',
    cost: 'From $35/session',
  },
  {
    icon: Heart,
    image: '/images/ayurveda_njavarakizhi.png',
    en: { name: 'Njavarakizhi', tagline: 'Medicated Rice Therapy', desc: 'A unique Kerala treatment using boluses of cooked Njavara rice dipped in medicated milk and herbal decoction. Excellent for neurological conditions, muscular weakness and post-stroke rehabilitation.' },
    ar: { name: 'نجاواراكيزي', tagline: 'علاج الأرز الطبي', desc: 'علاج كيرلي فريد باستخدام كمادات من أرز نجاوارا المطبوخ مغمورة في حليب طبي ومنقوع أعشاب. ممتاز للحالات العصبية وضعف العضلات وإعادة التأهيل بعد السكتة الدماغية.' },
    duration: '60–90 min',
    cost: 'From $45/session',
  },
  {
    icon: Sparkles,
    image: '/images/ayurveda_rasayana.png',
    link: '/treatments/rasayana-anti-aging',
    en: { name: 'Rasayana (Rejuvenation)', tagline: 'Anti-Ageing & Vitality', desc: 'A holistic anti-ageing programme combining diet, herbal supplements, lifestyle changes and specific therapies to revitalise the body, improve immunity and slow cellular ageing.' },
    ar: { name: 'راساياناً (الشباب الدائم)', tagline: 'مكافحة الشيخوخة والحيوية', desc: 'برنامج شامل لمكافحة الشيخوخة يجمع بين النظام الغذائي والمكملات العشبية وتغييرات نمط الحياة والعلاجات المحددة لتنشيط الجسم وتحسين المناعة.' },
    duration: '14–21 days',
    cost: 'From $1,200',
  },
  {
    icon: Droplets,
    image: '/images/ayurveda_shirodhara.png',
    link: '/treatments/alopecia-scalp-ayurveda',
    en: { name: 'Alopecia & Scalp Therapy (Indralupta)', tagline: 'Natural Follicle Regrowth', desc: 'A specialized clinical protocol combining Shirolepa (herbal scalp packs), Takradhara (cooling buttermilk stream), and sterile leech therapy (Jalaukavacharana) to re-open micro-capillaries and treat Alopecia Areata at the root.' },
    ar: { name: 'علاج الثعلبة وإنبات الشعر (إندرالوبتا)', tagline: 'إعادة إنبات البصيلات طبيعياً', desc: 'بروتوكول سريري متخصص يجمع بين لبخات شيروليبا العشبية وتاكرادارا والعلاج بالعلق الطبي المعقم لإعادة تنشيط البصيلات الخاملة وعلاج الثعلبة البقعية من الجذور.' },
    duration: '14–21 days',
    cost: 'From $950',
  },
];


const conditions = [
  { en: 'Alopecia Areata & Hair Loss (Indralupta)', ar: 'الثعلبة البقعية وتساقط الشعر (إندرالوبتا)', link: '/treatments/alopecia-scalp-ayurveda' },
  { en: 'Chronic Back & Joint Pain', ar: 'آلام الظهر والمفاصل المزمنة', link: '/treatments/spine-joint-ayurveda' },
  { en: 'Arthritis & Spondylitis', ar: 'التهاب المفاصل والفقرات', link: '/treatments/spine-joint-ayurveda' },
  { en: 'Stress, Anxiety & Insomnia', ar: 'التوتر، القلق والأرق', link: '/treatments/shirodhara-mental-wellness' },
  { en: 'Skin Disorders (Psoriasis, Eczema)', ar: 'أمراض الجلد (الصدفية، الإكزيما)' },
  { en: 'Neurological Conditions', ar: 'الاضطرابات العصبية' },
  { en: 'Obesity & Metabolic Disorders', ar: 'السمنة واضطرابات الأيض', link: '/treatments/panchakarma-detox' },
];

export default async function AyurvedaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isRtl ? 'الرئيسية' : 'Home', url: `https://www.treatinkerala.com/${locale}` },
    { name: isRtl ? 'الأيورفيدا' : 'Ayurveda', url: `https://www.treatinkerala.com/${locale}/ayurveda` },
  ]);
  const webPageSchema = getMedicalWebPageSchema(locale, {
    title: isRtl ? 'الأيورفيدا في كيرلا' : 'Ayurveda in Kerala',
    description: isRtl
      ? 'كيرلا هي مهد الأيورفيدا، مع أطباء معتمدين وبرامج مخصصة.'
      : 'Kerala is the home of Ayurveda, with certified physicians and personalised programmes.',
    slug: 'ayurveda',
    speakableSelectors: ['h1', 'p'],
  });

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-[#FAF7F2] text-[#1B4332]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="page-top pb-16 lg:pb-24">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5 text-start">
              <span className="eyebrow block">{isRtl ? 'كيرلا · أيورفيدا' : 'Kerala · Ayurveda'}</span>
              <h1 className="type-hero">
                {isRtl ? 'الأيورفيدا في كيرلا.' : 'Ayurveda in Kerala.'}
              </h1>
              <p className="copy max-w-xl">
                {isRtl
                  ? 'كيرلا هي مهد الأيورفيدا، مع أطباء معتمدين وبرامج مخصصة.'
                  : 'Kerala is the home of Ayurveda, with certified physicians and personalised programmes.'}
              </p>
              <div className="pt-2">
                <Link
                  href="/get-estimate"
                  className="btn-primary min-h-12 px-7 py-3.5 text-base"
                >
                  {isRtl ? 'احصل على برنامج مخصص' : 'Get a custom programme'}
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <PremiumImage
                src="/images/ayurveda_treatment_hero.png"
                alt={isRtl ? 'علاج الأيورفيدا في كيرلا' : 'Ayurveda treatment in Kerala'}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 border-s border-t border-dotted border-[#1B4332]/25 lg:grid-cols-4">
            {[
              { val: '5,000+', labelEn: 'Years of practice', labelAr: 'سنة من الممارسة' },
              { val: '200+', labelEn: 'Certified centres', labelAr: 'مركز معتمد' },
              { val: '60%', labelEn: 'Lower cost than the West', labelAr: 'أقل من تكلفة الغرب' },
              { val: '24/7', labelEn: 'Coordinator support', labelAr: 'دعم منسق' },
            ].map((stat) => (
              <div
                key={stat.val}
                className="border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6"
              >
                <dt className="text-xs font-semibold text-[#5D6B64]">
                  {isRtl ? stat.labelAr : stat.labelEn}
                </dt>
                <dd dir="ltr" className="mt-2 font-display text-2xl font-medium text-[#1B4332] tabular-nums sm:text-3xl">
                  {stat.val}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── KEY TREATMENTS ───────────────────────────────────── */}
      <section className="section-y border-b border-dotted border-[#1B4332]/25">
        <div className="container-site">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">{isRtl ? 'العلاجات الأيورفيدية' : 'Ayurvedic therapies'}</span>
            <h2 className="type-title">
              {isRtl ? 'علاجات الأيورفيدا.' : 'Ayurveda therapies.'}
            </h2>
            <p className="copy">
              {isRtl
                ? 'كل علاج يُصمم بعد استشارة طبيب أيورفيدي معتمد.'
                : 'Every therapy is personalised by a certified Ayurvedic physician.'}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((t) => {
              const content = isRtl ? t.ar : t.en;
              return (
                <li key={t.en.name} className="flex">
                  <div className="flex flex-1 flex-col justify-between gap-6 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6">
                    <div className="space-y-2">
                      <span className="eyebrow block">{content.tagline}</span>
                      <h3 className="type-h4">
                        {t.link ? (
                          <Link
                            href={t.link}
                            className="transition-colors hover:text-[#2D6A4F]"
                          >
                            {content.name}
                          </Link>
                        ) : (
                          content.name
                        )}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4A5C52]">{content.desc}</p>
                    </div>

                    <p className="text-xs font-medium text-[#5D6B64]">
                      {t.duration}
                      <span aria-hidden="true" className="mx-1.5 text-[#1B4332]/25">·</span>
                      {t.cost}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── CONDITIONS TREATED ───────────────────────────────── */}
      <section className="section-y bg-white border-b border-dotted border-[#1B4332]/25">
        <div className="container-site">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-xl">
              <span className="eyebrow">{isRtl ? 'الحالات التي يعالجها' : 'Conditions treated'}</span>
              <h2 className="type-title mt-3">
                {isRtl ? 'ما يعالجه الأيورفيدا.' : 'What Ayurveda treats.'}
              </h2>
              <p className="copy mt-4">
                {isRtl
                  ? 'يُستخدم الأيورفيدا للحالات المزمنة والمتكررة، وللوقاية من المرض.'
                  : 'Ayurveda is used for chronic and recurring conditions, and for preventive wellness.'}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {conditions.map((c) => (
                  <li
                    key={c.en}
                    className="border-b border-dotted border-[#1B4332]/25 py-2.5 text-sm"
                  >
                    {c.link ? (
                      <Link
                        href={c.link}
                        className="font-medium text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
                      >
                        {isRtl ? c.ar : c.en}
                      </Link>
                    ) : (
                      <span className="text-[#3D4A43]">{isRtl ? c.ar : c.en}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <PremiumImage
                  src="/images/kerala_wellness_resort_hero.png"
                  alt={isRtl ? 'منتجع استشفاء في كيرلا' : 'Wellness resort in Kerala'}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <h3 className="type-h3">
                {isRtl ? 'لماذا كيرلا للأيورفيدا؟' : 'Why Kerala for Ayurveda?'}
              </h3>
              <ul className="divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25 text-sm leading-relaxed text-[#4A5C52]">
                {[
                  {
                    en: 'Monsoon (June–November) is the traditional season for Ayurveda.',
                    ar: 'موسم الأمطار (يونيو–نوفمبر) هو الموسم التقليدي للأيورفيدا.',
                  },
                  {
                    en: '800+ medicinal plant species grow wild in Kerala’s forests.',
                    ar: 'أكثر من 800 نوع من النباتات الطبية تنمو في غابات كيرلا.',
                  },
                  {
                    en: 'Hereditary Vaidya families have practised here for generations.',
                    ar: 'عائلات فيدية ورثت الممارسة لأجيال متتالية.',
                  },
                  {
                    en: 'Kerala certifies Ayurveda centres, so quality can be verified.',
                    ar: 'حكومة كيرلا تعتمد مراكز الأيورفيدا، فيمكن التحقق من جودتها.',
                  },
                ].map((pt) => (
                  <li key={pt.en} className="py-3">{isRtl ? pt.ar : pt.en}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="bg-[#1B4332] section-y">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <h2 className="type-title text-white">
              {isRtl ? 'دعنا نصمم برنامجك الأيورفيدي.' : 'Let us design your Ayurveda programme.'}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/70">
              {isRtl
                ? 'أخبرنا عن حالتك وسنرسل خطة علاج وتكلفة تقديرية خلال ٢٤ ساعة.'
                : 'Tell us about your condition and we will send a treatment plan and cost estimate within 24 hours.'}
            </p>
            <div className="pt-1">
              <Link
                href="/get-estimate"
                className="btn-primary min-h-12 bg-white px-7 py-3.5 text-base text-[#1B4332] hover:bg-[#FAF7F2]"
              >
                {isRtl ? 'اطلب تقدير التكلفة' : 'Request an estimate'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
