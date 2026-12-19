// Single source of truth for indicative Kerala hospital procedure cost ranges (USD).
// Figures represent broad market benchmarks only — actual bills are issued directly
// by the treating hospital after reviewing medical reports.

export interface IndicativePriceRange {
  keralaMin: number;
  keralaMax: number;
  suggestedDays: number;
  uk: number;
  usa: number;
  uae: number;
}

export const INDICATIVE_PRICING = {
  cardiac: { keralaMin: 5500, keralaMax: 10500, suggestedDays: 21, uk: 40000, usa: 120000, uae: 28000 },
  orthopaedics: { keralaMin: 4200, keralaMax: 8500, suggestedDays: 18, uk: 19000, usa: 45000, uae: 20000 },
  dental: { keralaMin: 500, keralaMax: 4500, suggestedDays: 7, uk: 2800, usa: 4500, uae: 2200 },
  fertility: { keralaMin: 2500, keralaMax: 5500, suggestedDays: 20, uk: 9000, usa: 16500, uae: 9500 },
  ayurveda: { keralaMin: 1200, keralaMax: 3500, suggestedDays: 21, uk: 5500, usa: 8500, uae: 4200 },
  oncology: { keralaMin: 5000, keralaMax: 35000, suggestedDays: 30, uk: 65000, usa: 150000, uae: 55000 },
  neurosurgery: { keralaMin: 5500, keralaMax: 18000, suggestedDays: 14, uk: 38000, usa: 95000, uae: 30000 },
  gastroenterology: { keralaMin: 25000, keralaMax: 55000, suggestedDays: 21, uk: 130000, usa: 290000, uae: 105000 },
  ophthalmology: { keralaMin: 800, keralaMax: 3500, suggestedDays: 7, uk: 6000, usa: 8500, uae: 4500 },
  other: { keralaMin: 1000, keralaMax: 8000, suggestedDays: 14, uk: 15000, usa: 35000, uae: 12000 },
} as const satisfies Record<string, IndicativePriceRange>;

export const PRICING_DISCLAIMER = {
  en: 'Indicative Kerala hospital range — actual bill depends on diagnosis, implant brand, and stay. Final quote is issued directly by the hospital.',
  ar: 'نطاق استرشادي لمستشفيات كيرلا — تعتمد الفاتورة الفعلية على التشخيص ونوع الغرسة ومدة الإقامة، ويصدر العرض النهائي مباشرة من المستشفى.',
} as const;

const USD_TO_AED = 3.67;

export function formatUsdRange(min: number, max: number): string {
  return `$${min.toLocaleString('en-US')} – $${max.toLocaleString('en-US')}`;
}

export function formatAedRange(min: number, max: number): string {
  const aedMin = Math.round((min * USD_TO_AED) / 100) * 100;
  const aedMax = Math.round((max * USD_TO_AED) / 100) * 100;
  return `${aedMin.toLocaleString('en-US')} – ${aedMax.toLocaleString('en-US')} د.إ`;
}
