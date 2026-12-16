'use client';

import React from 'react';
import { Link } from '@/i18n/routing';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import WhatsAppButton from './WhatsAppButton';

interface Props {
  locale: string;
  waMessage: string;
  topic: string;
  tone?: 'light' | 'dark';
  estimateLabel?: string;
  waLabel?: string;
}

/**
 * One primary action per device: WhatsApp on phones (one tap), the estimate
 * form on wider screens, with WhatsApp kept as a quiet text link there.
 */
export default function ContactCta({
  locale,
  waMessage,
  topic,
  tone = 'light',
  estimateLabel,
  waLabel,
}: Props) {
  const isRtl = locale === 'ar';
  const waHref = `https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(waMessage)}`;
  const formLabel = estimateLabel ?? (isRtl ? 'اطلب تقديراً مجانياً' : 'Get a free estimate');
  const waText = waLabel ?? (isRtl ? 'واتساب' : 'WhatsApp');

  const formClass =
    tone === 'dark'
      ? 'inline-flex min-h-12 w-full items-center justify-center rounded-(--radius-control) border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto sm:border-transparent sm:bg-white sm:text-[#1B4332] sm:hover:bg-[#FAF7F2]'
      : 'inline-flex min-h-12 w-full items-center justify-center rounded-(--radius-control) border border-[#1B4332]/20 px-7 py-3.5 text-base font-semibold text-[#1B4332] transition-colors hover:bg-white sm:w-auto sm:border-transparent sm:bg-[#1B4332] sm:text-white sm:hover:bg-[#2D6A4F]';

  return (
    <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:gap-7">
      <WhatsAppButton
        href={waHref}
        topic={topic}
        buttonText={`${topic} (mobile)`}
        className={
          tone === 'dark'
            ? 'btn-primary min-h-12 w-full bg-white px-7 py-3.5 text-base text-[#1B4332] hover:bg-[#FAF7F2] sm:hidden'
            : 'btn-primary min-h-12 w-full px-7 py-3.5 text-base sm:hidden'
        }
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>{waText}</span>
      </WhatsAppButton>

      <Link href="/get-estimate" className={formClass}>
        {formLabel}
      </Link>

      <WhatsAppButton
        href={waHref}
        topic={topic}
        buttonText={`${topic} (desktop link)`}
        className={`hidden min-h-11 items-center text-sm font-semibold underline underline-offset-4 transition-colors sm:inline-flex ${
          tone === 'dark'
            ? 'text-white decoration-white/30 hover:decoration-white'
            : 'text-[#1B4332] decoration-[#1B4332]/30 hover:decoration-[#1B4332]'
        }`}
      >
        <span>{isRtl ? 'أو راسلنا عبر واتساب' : 'Or message us on WhatsApp'}</span>
      </WhatsAppButton>
    </div>
  );
}
