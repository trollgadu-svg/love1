'use client';

import { useState } from 'react';

const styles = ['Romantic', 'Personalized', 'Luxury', 'Experience'];
const budgets = ['Under ₹1,000 / $50', '₹1,000–₹5,000 / $50–$150', '₹5,000–₹15,000 / $150–$500', '₹15,000+ / $500+'];

export function QuickGiftFinder() {
  const [style, setStyle] = useState('');
  const [budget, setBudget] = useState('');
  return <section id="gift-finder" className="scroll-mt-8 bg-[#292321] px-4 py-14 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8b7a9]">Quick gift finder</p><h2 className="mt-3 font-playfair text-3xl sm:text-4xl">Find the right direction</h2><p className="mt-3 max-w-2xl text-[#d7c8c3]">Start with the kind of feeling you want the gift to create, then narrow it by budget.</p><div className="mt-8 grid gap-8 md:grid-cols-2"><div><h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#e8b7a9]">What kind of gift?</h3><div className="grid grid-cols-2 gap-2">{styles.map((item) => <button key={item} type="button" onClick={() => setStyle(item)} aria-pressed={style === item} className={`border px-4 py-3 text-left text-sm transition ${style === item ? 'border-[#e8b7a9] bg-[#9b4d58] text-white' : 'border-[#66524d] text-[#f2e7e2] hover:border-[#e8b7a9]'}`}>{item}</button>)}</div></div><div><h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#e8b7a9]">Choose your budget</h3><div className="grid gap-2 sm:grid-cols-2">{budgets.map((item) => <button key={item} type="button" onClick={() => setBudget(item)} aria-pressed={budget === item} className={`border px-4 py-3 text-left text-sm transition ${budget === item ? 'border-[#e8b7a9] bg-[#9b4d58] text-white' : 'border-[#66524d] text-[#f2e7e2] hover:border-[#e8b7a9]'}`}>{item}</button>)}</div></div></div><p className="mt-8 min-h-6 text-sm text-[#f2d8ce]" aria-live="polite">{style && budget ? `A ${style.toLowerCase()} gift in the ${budget.toLowerCase()} range is a good place to start.` : style ? `${style} is selected. Add a budget to narrow the search.` : budget ? `${budget} is selected. Choose a gift style to continue.` : 'Choose one option in each group to narrow your search.'}</p></div></section>;
}
