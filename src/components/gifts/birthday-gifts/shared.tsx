'use client';
import { type ReactNode, memo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/* ────────────────────────────────────────────
   SectionTitle
──────────────────────────────────────────── */
interface SectionTitleProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark' | 'rose';
}
export const SectionTitle = memo(function SectionTitle({
  badge,
  title,
  description,
  align = 'center',
  theme = 'light',
}: SectionTitleProps) {
  const isDark = theme === 'dark';
  const isRose = theme === 'rose';
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}>
      {badge && (
        <p className={`text-xs sm:text-sm uppercase tracking-[0.35em] ${isDark ? 'text-rose-300' : isRose ? 'text-rose-600' : 'text-rose-600'}`}>
          {badge}
        </p>
      )}
      <h2 className={`mt-3 text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-7xl mx-auto ${isDark ? 'text-rose-100' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
});

/* ────────────────────────────────────────────
   SectionDivider
──────────────────────────────────────────── */
export const SectionDivider = memo(function SectionDivider() {
  return (
    <div className="mx-auto my-16 flex items-center justify-center gap-4 text-rose-300 text-sm uppercase tracking-[0.45em]">
      <span className="inline-block h-px w-16 bg-rose-200" />
      <span>♥</span>
      <span className="inline-block h-px w-16 bg-rose-200" />
    </div>
  );
});

/* ────────────────────────────────────────────
   GlassCard
──────────────────────────────────────────── */
interface GlassCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'li';
}
export const GlassCard = memo(function GlassCard({
  children,
  className = '',
  as: Tag = 'div',
}: GlassCardProps) {
  return (
    <Tag className={`rounded-3xl border border-white/20 bg-white/70 p-6 shadow-lg backdrop-blur-sm transition-all hover:shadow-xl ${className}`}>
      {children}
    </Tag>
  );
});

/* ────────────────────────────────────────────
   PremiumButton
──────────────────────────────────────────── */
interface PremiumButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  ariaLabel?: string;
}
export const PremiumButton = memo(function PremiumButton({
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  ariaLabel,
}: PremiumButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2';
  const variants = {
    primary: 'bg-rose-600 text-white hover:bg-rose-700',
    secondary: 'border border-rose-600 text-rose-700 hover:bg-rose-50',
    ghost: 'border border-slate-200 text-gray-700 hover:bg-slate-50 hover:border-rose-300',
  };
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) {
    return <Link href={href} className={cls} aria-label={ariaLabel}>{children}</Link>;
  }
  return <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>{children}</button>;
});

/* ────────────────────────────────────────────
   ScoreBadge
──────────────────────────────────────────── */
interface ScoreBadgeProps {
  label: string;
  value: string;
}
export const ScoreBadge = memo(function ScoreBadge({ label, value }: ScoreBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 ring-1 ring-rose-200">
      <span>{label}</span>
      <span className="text-rose-600">{value}</span>
    </div>
  );
});

/* ────────────────────────────────────────────
   LoveVerseScoreMeter
   Proprietary scoring display component
──────────────────────────────────────────── */
interface LoveVerseScoreMeterProps {
  score: string;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}
export const LoveVerseScoreMeter = memo(function LoveVerseScoreMeter({
  score,
  label,
  size = 'sm',
}: LoveVerseScoreMeterProps) {
  const sizeClasses = size === 'lg' ? 'text-lg' : size === 'md' ? 'text-sm' : 'text-xs';
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-50 to-amber-50 px-3 py-1 ring-1 ring-rose-200/50">
      <span className={`font-semibold text-rose-700 ${sizeClasses}`}>{score}</span>
      <span className={`text-rose-500 ${sizeClasses === 'text-xs' ? 'text-[10px]' : 'text-xs'}`}>{label}</span>
    </div>
  );
});

/* ────────────────────────────────────────────
   GiftCard
   Reusable card for gift ideas
──────────────────────────────────────────── */
interface GiftCardProps {
  name: string;
  category: string;
  loveverseScore?: string;
  bestFor?: string;
  index: number;
}
export const GiftCard = memo(function GiftCard({ name, category, loveverseScore, bestFor, index }: GiftCardProps) {
  const categoryColors: Record<string, string> = {
    romantic: 'bg-pink-100 text-pink-700',
    luxury: 'bg-amber-100 text-amber-700',
    personalized: 'bg-purple-100 text-purple-700',
    experience: 'bg-blue-100 text-blue-700',
    budget: 'bg-green-100 text-green-700',
    diy: 'bg-orange-100 text-orange-700',
    trending: 'bg-cyan-100 text-cyan-700',
  };
  const categoryColor = categoryColors[category] || 'bg-gray-100 text-gray-700';
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-rose-200 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-gray-400">#{index + 1}</span>
            <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${categoryColor}`}>
              {category}
            </span>
          </div>
          <h3 className="text-base font-semibold text-gray-900 group-hover:text-rose-600 transition-colors">{name}</h3>
          {bestFor && <p className="text-xs text-gray-500 mt-1">Best for: {bestFor}</p>}
        </div>
        {loveverseScore && (
          <div className="flex-shrink-0 text-right">
            <span className="text-[10px] font-bold text-rose-600 whitespace-nowrap">{loveverseScore}</span>
          </div>
        )}
      </div>
    </div>
  );
});