'use client';

import { useEffect, useRef, useState } from 'react';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: 120, suffix: '+', label: 'Editorial Guides' },
  { value: 15, suffix: '', label: 'Categories' },
  { value: 100, suffix: '+', label: 'Relationship Tips' },
  { value: 10, suffix: 'K+', label: 'Readers Helped' },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export function RelationshipStats() {
  return (
    <section className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="group relative p-4 md:p-8 rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-100 hover:border-rose-200/50 hover:bg-white/80 transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/5"
            >
              <div className="text-2xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-rose-500 to-purple-600 bg-clip-text text-transparent mb-1 md:mb-2">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs md:text-base text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}