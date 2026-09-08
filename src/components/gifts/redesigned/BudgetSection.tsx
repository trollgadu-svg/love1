import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'

const budgets = [
  {
    title: 'Under ₹500',
    price: '₹500',
    rating: 4.2,
    desc: 'Perfect for New Couples',
    ideas: '12 Ideas',
    href: '/gifts/under-500',
    color: 'from-emerald-900/40 to-emerald-950/40',
    border: 'border-emerald-700/30 hover:border-emerald-500/50',
  },
  {
    title: 'Under ₹1,000',
    price: '₹1,000',
    rating: 4.4,
    desc: 'Thoughtful & Charming',
    ideas: '18 Ideas',
    href: '/gifts/under-1000',
    color: 'from-teal-900/40 to-teal-950/40',
    border: 'border-teal-700/30 hover:border-teal-500/50',
  },
  {
    title: 'Under ₹2,000',
    price: '₹2,000',
    rating: 4.6,
    desc: 'Premium & Classy',
    ideas: '24 Ideas',
    href: '/gifts/under-2000',
    color: 'from-amber-900/40 to-amber-950/40',
    border: 'border-amber-700/30 hover:border-amber-500/50',
  },
  {
    title: 'Under ₹5,000',
    price: '₹5,000',
    rating: 4.8,
    desc: 'Luxury & Elegant',
    ideas: '30 Ideas',
    href: '/gifts/under-5000',
    color: 'from-rose-900/40 to-rose-950/40',
    border: 'border-rose-700/30 hover:border-rose-500/50',
  },
  {
    title: 'Under ₹10,000',
    price: '₹10,000',
    rating: 4.9,
    desc: 'Designer & Exclusive',
    ideas: '36 Ideas',
    href: '/gifts/under-10000',
    color: 'from-purple-900/40 to-purple-950/40',
    border: 'border-purple-700/30 hover:border-purple-500/50',
  },
]

export default function BudgetSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-amber-500">Gift Ideas By Budget</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Romantic Gifts For Every Price Point</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3">Find the perfect gift within your budget, from thoughtful affordable options to premium luxury selections.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {budgets.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className={`group block rounded-3xl bg-gradient-to-br ${item.color} bg-zinc-900 p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border ${item.border}`}
            >
              {/* Price */}
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-1">Budget</p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">{item.title}</h3>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mt-3">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-3.5 w-3.5 ${
                        s <= Math.round(item.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-zinc-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-zinc-400">{item.rating}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 mt-3">{item.desc}</p>

              {/* Ideas count */}
              <div className="mt-4 inline-block text-xs font-semibold uppercase tracking-wide text-amber-300 bg-amber-900/30 border border-amber-700/30 px-3 py-1.5 rounded-full">
                {item.ideas}
              </div>

              {/* CTA */}
              <div className="mt-5 text-amber-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Explore <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}