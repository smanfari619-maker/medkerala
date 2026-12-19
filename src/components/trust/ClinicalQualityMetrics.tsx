import React from 'react';
import { ShieldCheck, Activity, Award, CheckCircle2, FileCheck, HeartPulse } from 'lucide-react';

interface Props {
  locale: string;
  isAyurveda?: boolean;
}

export default function ClinicalQualityMetrics({ locale, isAyurveda = false }: Props) {
  const isRtl = locale === 'ar';

  const modernMetrics = [
    {
      icon: Activity,
      stat: 'JCI / NABH',
      labelEn: 'Accredited Partner Hospitals',
      labelAr: 'مستشفيات شريكة معتمدة',
      subEn: 'Accreditation is listed as each hospital publishes it and can be verified with the accrediting body (JCI or NABH).',
      subAr: 'نذكر اعتماد كل مستشفى كما تعلنه المنشأة، ويمكنك التحقق منه لدى الجهة المانحة (JCI أو NABH).',
      color: 'text-primary-green',
      bg: 'bg-emerald-50'
    },
    {
      icon: ShieldCheck,
      stat: 'On the Bill',
      labelEn: 'Implant Brand & Batch Traceability',
      labelAr: 'تتبع الغرسات على الفاتورة',
      subEn: 'The implant brand, model and batch number are printed on the hospital invoice for every procedure.',
      subAr: 'تُطبع ماركة الغرسة وطرازها ورقم تشغيلتها على فاتورة المستشفى لكل عملية.',
      color: 'text-[#8C6D37]',
      bg: 'bg-[#D4A96A]/15'
    },
    {
      icon: Award,
      stat: 'Hospital Panel',
      labelEn: 'Hospital-Appointed Consultants',
      labelAr: 'استشاريون معتمدون من المستشفى',
      subEn: 'Your surgery is performed by the partner hospital\'s own appointed specialists; their credentials are shared in your treatment plan.',
      subAr: 'يجري العملية استشاريون معتمدون لدى المستشفى الشريك، ونشارك مؤهلاتهم في خطة العلاج المكتوبة.',
      color: 'text-[#1B4332]',
      bg: 'bg-slate-100'
    },
    {
      icon: FileCheck,
      stat: 'Direct Bill',
      labelEn: 'Direct Hospital Billing',
      labelAr: 'فوترة مباشرة للمستشفى',
      subEn: 'You pay the hospital cashier directly against an official itemised invoice. Optional coordination fees are quoted separately upfront.',
      subAr: 'تدفع مباشرة في حساب المستشفى مقابل فاتورة رسمية مفصلة، وتُحدَّد رسوم التنسيق الاختيارية بشكل منفصل ومسبق.',
      color: 'text-primary-green',
      bg: 'bg-emerald-50'
    }
  ];

  const ayurvedaMetrics = [
    {
      icon: Award,
      stat: 'Green Leaf',
      labelEn: 'Kerala Green Leaf & NABH Centres',
      labelAr: 'تصنيف الورقة الخضراء واعتماد NABH',
      subEn: 'Green Leaf is the Government of Kerala\'s classification for Ayurveda centres; ask to see the centre\'s certificate on arrival.',
      subAr: 'الورقة الخضراء تصنيف حكومة كيرلا لمراكز الأيورفيدا؛ اطلب الاطلاع على شهادة المركز عند الوصول.',
      color: 'text-[#8C6D37]',
      bg: 'bg-[#D4A96A]/15'
    },
    {
      icon: ShieldCheck,
      stat: 'BAMS / MD',
      labelEn: 'Registered Ayurvedic Physicians',
      labelAr: 'أطباء أيورفيدا مسجلون',
      subEn: 'Prescriptions and therapies at partner centres are given by registered BAMS or MD (Ayurveda) physicians.',
      subAr: 'الوصفات والعلاجات في المراكز الشريكة يقدمها أطباء مسجلون حملة BAMS أو MD (Ayurveda).',
      color: 'text-primary-green',
      bg: 'bg-emerald-50'
    },
    {
      icon: Activity,
      stat: '1902',
      labelEn: 'Kottakkal Arya Vaidya Sala (AVS)',
      labelAr: 'كوتاكال آريا فايديا سالا (AVS)',
      subEn: 'AVS Kottakkal was established in 1902. Outpatient consultations and inpatient admissions are arranged through their hospital desk.',
      subAr: 'تأسست آريا فايديا سالا في كوتاكال عام 1902، ونرتب العيادات الخارجية والتنويم عبر مكتب المرضى الدوليين.',
      color: 'text-[#1B4332]',
      bg: 'bg-slate-100'
    },
    {
      icon: FileCheck,
      stat: 'Direct Bill',
      labelEn: 'Direct Centre Billing',
      labelAr: 'دفع مباشر للمركز',
      subEn: 'No hidden markup on treatment packages. Your treatment invoice is issued directly by the centre; concierge fees are quoted separately upfront.',
      subAr: 'بدون أي زيادة مخفية على باقات العلاج؛ يصدر المركز الفاتورة مباشرة وتُحدَّد رسوم الكونسيرج مسبقاً.',
      color: 'text-primary-green',
      bg: 'bg-emerald-50'
    }
  ];

  const metrics = isAyurveda ? ayurvedaMetrics : modernMetrics;

  return (
    <div className="container-site my-12">
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1B4332]/8  relative overflow-hidden">
        {/* Subtle decorative gold line */}

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1 rounded-lg bg-emerald-50 text-primary-green">
                <HeartPulse className="h-4 w-4" />
              </span>
              <span className="eyebrow eyebrow-light">
                {isAyurveda
                  ? (isRtl ? 'تصنيف حكومي واعتمادات' : 'Statutory Classification & Accreditation')
                  : (isRtl ? 'الاعتمادات والفاتورة المباشرة' : 'Accreditation & Billing Transparency')}
              </span>
            </div>
            <h3 className="type-h3">
              {isAyurveda
                ? (isRtl ? 'ما يمكنك التحقق منه في كل مركز أيورفيدا شريك' : 'What You Can Verify at Every Partner Ayurveda Centre')
                : (isRtl ? 'ما يمكنك التحقق منه في كل مستشفى شريك' : 'What You Can Verify at Every Partner Hospital')}
            </h3>
          </div>

          <p className="text-xs text-text-muted max-w-md">
            {isAyurveda
              ? (isRtl
                  ? 'نعرض ما يمكن التأكد منه من المستندات الرسمية للمركز، ولا ننشر نسب نجاح أو أرقام خبرة لا يمكن التحقق منها.'
                  : 'We list what can be confirmed from the centre\'s own documents, and we do not publish success rates or experience figures that cannot be verified.')
              : (isRtl
                  ? 'نعرض ما يمكن التأكد منه من مستندات المستشفى الشريك، ولا ننشر نسب نجاح أو معدلات عدوى لا يمكن التحقق منها.'
                  : 'We list what can be confirmed from the partner hospital\'s own documents, and we do not publish success rates or infection figures that cannot be verified.')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#1B4332]/8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`p-2.5 rounded-xl ${m.bg} ${m.color}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-lg font-bold text-[#1B4332] font-display">
                      {m.stat}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-[#1B4332] mb-1.5 leading-snug">
                    {isRtl ? m.labelAr : m.labelEn}
                  </h4>

                  <p className="text-xs text-[#4A5C52] leading-relaxed font-light">
                    {isRtl ? m.subAr : m.subEn}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-dotted border-[#1B4332]/25 flex items-center gap-1 text-[10px] text-text-muted font-medium">
                  <CheckCircle2 className="h-3 w-3 text-primary-green shrink-0" />
                  <span>{isRtl ? 'قابل للتحقق من المستشفى أو المركز' : 'Verifiable with the hospital or centre'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
