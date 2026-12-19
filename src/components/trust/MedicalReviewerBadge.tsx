'use client';

import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  locale: string;
}

export default function MedicalReviewerBadge({ locale }: Props) {
  const isRtl = locale === 'ar';
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto my-6">
      <div className="bg-white rounded-2xl border border-[#1B4332]/8 p-4 sm:p-6 shadow-xs transition-all duration-200 hover:border-primary-green/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

          {/* Editorial standards */}
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="h-11 w-11 rounded-2xl bg-emerald-50 text-primary-green flex items-center justify-center shrink-0 border border-[#1B4332]/8">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary-green bg-emerald-50 px-2 py-0.5 rounded-md">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isRtl ? 'معايير التحرير والشفافية' : 'Editorial & Transparency Standards'}
                </span>
              </div>

              <div className="text-sm font-bold text-[#1B4332]">
                {isRtl ? 'إعداد وتنسيق: محسنة تي بي — كبيرة المنسقين الطبيين' : 'Coordinated by Muhsina TP, Chief Medical Coordinator'}
              </div>
              <p className="text-[11px] text-[#4A5C52]">
                {isRtl
                  ? 'معلومات إرشادية وتنسيقية (ليست تشخيصاً طبياً أو بديلاً عن طبيب المستشفى).'
                  : 'Coordination and planning guide sourced from partner hospitals (not a clinical diagnosis).'}
              </p>
            </div>
          </div>

          {/* Toggle Button for Editorial Standards */}
          <button
            type="button"
            onClick={() => setIsDetailsOpen(!isDetailsOpen)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-green hover:text-emerald-800 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>{isRtl ? 'معايير التحرير' : 'How we write this content'}</span>
            {isDetailsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Expandable Editorial Standards Panel */}
        {isDetailsOpen && (
          <div className="mt-4 pt-4 border-t border-dotted border-[#1B4332]/25 text-xs text-[#3D5245] space-y-3 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#1B4332]/8">
                <span className="font-bold text-[#1B4332] block mb-1">
                  {isRtl ? 'مصدر الأسعار' : 'Where the prices come from'}
                </span>
                <p className="text-[11px] text-[#4A5C52]">
                  {isRtl
                    ? 'الأسعار المعروضة تقديرية بناءً على أسعار المستشفيات الشريكة، ويتم تأكيد التكلفة النهائية بخطة علاج مكتوبة بعد مراجعة التقارير الطبية.'
                    : 'Cost ranges are indicative, based on partner hospital rates. Your final cost is confirmed in a written treatment plan after your medical reports are reviewed.'}
                </p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#1B4332]/8">
                <span className="font-bold text-[#1B4332] block mb-1 flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary-green" />
                  {isRtl ? 'الاعتمادات' : 'Accreditation status'}
                </span>
                <p className="text-[11px] text-[#4A5C52]">
                  {isRtl
                    ? 'نذكر اعتمادات المستشفيات (JCI وNABH) كما تعلنها كل منشأة، ويمكنك التحقق منها لدى الجهة المانحة.'
                    : 'Hospital accreditations (JCI, NABH) are listed as each facility publishes them, and can be verified with the accrediting body.'}
                </p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#1B4332]/8">
                <span className="font-bold text-[#1B4332] block mb-1">
                  {isRtl ? 'بدون تقييمات غير موثقة' : 'No unverified ratings'}
                </span>
                <p className="text-[11px] text-[#4A5C52]">
                  {isRtl
                    ? 'لا نعرض تقييمات مرضى أو نسب نجاح لا يمكن التحقق منها لدى المستشفى الشريك.'
                    : 'We do not display patient ratings or success rates that cannot be verified with the partner facility.'}
                </p>
              </div>
            </div>

            <p className="text-[11px] text-text-muted italic pt-1">
              {isRtl
                ? 'إخلاء مسؤولية طبي: المحتوى لأغراض التثقيف والإرشاد الصحي ولا يغني عن الاستشارة والتشخيص الطبي المباشر من الطبيب المعالج.'
                : 'Medical Disclaimer: Content on TreatInKerala is for educational clarity and does not replace direct diagnostic medical consultation.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
