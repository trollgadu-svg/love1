'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { searchArticles } from '@/modules/relationship/data';
import { useRouter } from 'next/navigation';
import { HUB_BASE_PATH } from '@/modules/relationship/constants';

const SUGGESTIONS = [
  { label: 'Signs she likes you', href: '/relationship-advice/love-and-attraction/signs-she-likes-you' },
  { label: 'Red flags', href: '/relationship-advice/red-flags/relationship-red-flags' },
  { label: 'Trust issues', href: '/relationship-advice/trust/how-to-build-trust' },
  { label: 'Long distance', href: '/relationship-advice/long-distance' },
  { label: 'Healthy relationships', href: '/relationship-advice/healthy-relationships/is-my-relationship-healthy' },
];

export function RelationshipSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ title: string; slug: string; category: string; categorySlug: string }[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => {
      const matches = searchArticles(query);
      setResults(
        matches.slice(0, 6).map((a) => ({
          title: a.title,
          slug: a.slug,
          category: a.category.name,
          categorySlug: a.category.slug,
        }))
      );
      setIsOpen(true);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
          inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`${HUB_BASE_PATH}?search=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
    }
  };

  return (
    <section className="relative -mt-20 mb-20 z-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="relative">
          {/* Large Floating Search */}
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-200 via-purple-200 to-rose-200 rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="relative flex items-center bg-white/90 backdrop-blur-xl rounded-2xl border border-white/50 shadow-xl shadow-rose-500/5">
                <div className="pl-6 pr-3">
                  <svg className="w-6 h-6 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
                  onFocus={() => query.trim().length >= 2 && setIsOpen(true)}
                  placeholder="Search relationship advice..."
                  className="flex-1 py-5 bg-transparent text-lg text-gray-800 placeholder-gray-400 outline-none"
                  aria-label="Search relationship advice"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => { setQuery(''); setResults([]); setIsOpen(false); }}
                    className="pr-4 text-gray-400 hover:text-gray-600"
                    aria-label="Clear search"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <button
                  type="submit"
                  className="mr-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-rose-500/25 transition-all"
                >
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Search Results Dropdown */}
          {isOpen && results.length > 0 && (
            <div
              ref={dropdownRef}
              className="absolute top-full mt-2 left-0 right-0 bg-white/95 backdrop-blur-xl rounded-2xl border border-gray-100 shadow-2xl shadow-black/5 overflow-hidden z-50"
            >
              {results.map((result) => (
                <Link
                  key={`${result.categorySlug}-${result.slug}`}
                  href={`${HUB_BASE_PATH}/${result.categorySlug}/${result.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-6 py-4 hover:bg-rose-50/80 transition-colors border-b border-gray-50 last:border-0 group"
                >
                  <span className="text-gray-800 font-medium group-hover:text-rose-600 transition-colors">{result.title}</span>
                  <span className="text-sm text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{result.category}</span>
                </Link>
              ))}
            </div>
          )}

          {/* Suggestions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-gray-400 mr-1">Popular:</span>
            {SUGGESTIONS.map((suggestion) => (
              <Link
                key={suggestion.label}
                href={suggestion.href}
                className="px-4 py-1.5 rounded-full bg-white/40 backdrop-blur-sm border border-gray-200 text-sm text-gray-600 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50/50 transition-all"
              >
                {suggestion.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}