import Link from 'next/link'
import { ArrowRight, Heart, Shirt, Gem, Calendar } from 'lucide-react'

const collections = [
  {
    title: 'Gifts for Girlfriend',
    description: 'Romantic, personalized, and luxury gift ideas',
    href: '/gifts/gifts-for-girlfriend',
    count: 'Gift guide',
    tags: 'Romantic · Luxury · Personalized',
    icon: Heart,
    accent: 'bg-pink-50 text-pink-600',
  },
  {
    title: 'Gifts for Boyfriend',
    description: 'Unique, thoughtful gifts that show you care',
    href: '/gifts/gifts-for-boyfriend',
    count: 'Gift guide',
    tags: 'Trending · Unique · Thoughtful',
    icon: Shirt,
    accent: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Luxury Romantic Gifts',
    description: 'Premium high-end gifts for special occasions',
    href: '/gifts/luxury-romantic-gifts',
    count: 'Gift guide',
    tags: 'Editor\'s Pick · Premium · Exclusive',
    icon: Gem,
    accent: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Anniversary Gifts',
    description: 'Celebrate your love story with meaningful ideas',
    href: '/gifts/anniversary-gifts',
    count: 'Gift guide',
    tags: 'Popular · Meaningful · Timeless',
    icon: Calendar,
    accent: 'bg-red-50 text-red-600',
  },
]

export default function FeaturedCollections() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Curated Collections</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mt-3">Popular Categories</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-sm">
            Browse our most-loved gift guides, curated by occasion and relationship.
          </p>
        </div>

        {/* Responsive 2x2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {collections.map((cat, i) => {
            const Icon = cat.icon
            return (
              <Link
                key={i}
                href={cat.href}
                className="group relative bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
              >
                <div className="p-5 sm:p-6 flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 h-12 w-12 rounded-xl ${cat.accent} flex items-center justify-center`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-pink-600 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-1">{cat.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs font-semibold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-full">
                        {cat.count}
                      </span>
                      <span className="text-xs text-gray-400">{cat.tags}</span>
                    </div>
                    <div className="mt-2 text-xs font-semibold text-pink-600 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Explore <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/gifts/gifts-for-girlfriend"
            className="inline-flex items-center gap-2 text-pink-600 font-semibold text-sm uppercase tracking-[0.15em] hover:text-pink-700 transition-colors"
          >
            View All Collections <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}