'use client'

import dynamic from 'next/dynamic'
import { FAQSection, RelatedSection } from './_lazy-sections'

const FAQSectionDynamic = dynamic(() => Promise.resolve({ default: FAQSection }), {
  ssr: false,
  loading: () => <div className="py-24 text-center text-gray-400">Loading FAQ...</div>
})

const RelatedSectionDynamic = dynamic(() => Promise.resolve({ default: RelatedSection }), {
  ssr: false,
  loading: () => <div className="py-24 text-center text-gray-400">Loading Related Guides...</div>
})

const GiftFinderLazyDynamic = dynamic(() => import('./_lazy-sections').then(mod => ({ default: mod.GiftFinderLazy })), {
  ssr: false,
  loading: () => <div className="py-16 text-center text-gray-400">Loading Gift Finder...</div>
})

export { FAQSectionDynamic as FAQSection, RelatedSectionDynamic as RelatedSection, GiftFinderLazyDynamic as GiftFinderLazy }