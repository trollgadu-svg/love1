'use client';

import type { GiftItem } from '@/data/experience-gifts/giftData';
import { GiftCard } from './GiftCard';

interface Props {
  gifts: GiftItem[];
  badge: string;
  title: string;
  subtitle: string;
}

export function GiftGrid({ gifts, badge, title, subtitle }: Props) {
  return (
    <section id="best-gifts" className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">{badge}</span>
          <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">{subtitle}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gifts.map((gift) => (
            <GiftCard key={gift.name} gift={gift} />
          ))}
        </div>
      </div>
    </section>
  );
}