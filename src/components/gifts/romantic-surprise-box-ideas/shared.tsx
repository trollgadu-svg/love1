/**
 * Shared UI primitives for the Romantic Surprise Box Ideas page.
 * Reusable, accessible, and minimal Tailwind duplication.
 */
'use client';
import { type ReactNode, memo } from 'react';

/* ────────────────────────────────────────────
   SectionTitle
   Renders a consistent section heading with an optional badge and description.
──────────────────────────────────────────── */
interface SectionTitleProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark' | 'amber';
}
export const SectionTitle = memo(function SectionTitle({
  badge,
  title,
  description,
  align = 'center',
  theme = 'light',
}: SectionTitleProps) {
  const isDark = theme === 'dark';
  const isAmber = theme === 'amber';
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : ''}`}>
      {badge && (
        <p
          className={`text-sm uppercase tracking-[0.32em] ${
            isDark ? 'text-amber-300' : isAmber ? 'text-amber-700' : 'text-amber-700'
          }`}
        >
          {badge}
        </p>
      )}
      <h2
        className={`mt-4 text-4xl font-semibold tracking-tight ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 max-w-3xl ${align === 'center' ? 'mx-auto' : ''} ${isDark ? 'text-slate-200' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
});

/* ────────────────────────────────────────────
   GlassCard
   A versatile card with glass-morphism styling.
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
    <Tag
      className={`rounded-3xl border border-white/20 bg-white/70 p-6 shadow-lg backdrop-blur-sm transition-all hover:shadow-xl ${className}`}
    >
      {children}
    </Tag>
  );
});

/* ────────────────────────────────────────────
   PremiumButton
   Accessible button/Link element with premium styling.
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
  const base =
    'inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2';
  const variants = {
    primary: 'bg-amber-600 text-white hover:bg-amber-700',
    secondary:
      'border border-amber-600 text-amber-700 hover:bg-amber-50',
    ghost: 'border border-slate-200 text-gray-700 hover:bg-slate-50 hover:border-amber-300',
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
});

/* ────────────────────────────────────────────
   SectionWrapper
   Consistent section container with padding and max-width.
──────────────────────────────────────────── */
interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: 'section' | 'div';
}
export const SectionWrapper = memo(function SectionWrapper({
  children,
  className = '',
  id,
  as: Tag = 'section',
}: SectionWrapperProps) {
  return (
    <Tag id={id} className={`py-16 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </Tag>
  );
});

/* ────────────────────────────────────────────
   InfoCard
   Simple card with heading, description, and optional children.
──────────────────────────────────────────── */
interface InfoCardProps {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  as?: 'div' | 'article';
}
export const InfoCard = memo(function InfoCard({
  title,
  description,
  children,
  className = '',
  as: Tag = 'div',
}: InfoCardProps) {
  return (
    <Tag
      className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md ${className}`}
    >
      <h3 className="text-2xl font-semibold text-gray-900">{title}</h3>
      {description && <p className="mt-3 text-gray-600">{description}</p>}
      {children}
    </Tag>
  );
});

/* ────────────────────────────────────────────
   StatCard
   Displays a metric stat (number + label).
──────────────────────────────────────────── */
interface StatCardProps {
  value: string;
  label: string;
}
export const StatCard = memo(function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-amber-200 bg-white/80 p-5 text-center shadow-sm backdrop-blur-sm">
      <p className="text-3xl font-bold text-amber-600">{value}</p>
      <p className="mt-1 text-sm uppercase tracking-[0.18em] text-gray-500">{label}</p>
    </div>
  );
});

/* ────────────────────────────────────────────
   ScoreBadge
   Displays a LoveVerse proprietary score metric.
──────────────────────────────────────────── */
interface ScoreBadgeProps {
  label: string;
  value: string;
}
export const ScoreBadge = memo(function ScoreBadge({ label, value }: ScoreBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
      <span>{label}</span>
      <span className="text-amber-600">{value}</span>
    </div>
  );
});