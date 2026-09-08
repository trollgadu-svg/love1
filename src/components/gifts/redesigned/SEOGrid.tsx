import Link from 'next/link'
import { Gift, Heart, Sparkles, Star, Compass, BookOpen, Music, Camera, Coffee, Globe, Palette, Zap } from 'lucide-react'

const categories = [
  { title: 'For Romantic Souls', href: '/gifts/personalized-romantic-gifts', icon: Heart, color: 'bg-rose-100 text-rose-600' },
  { title: 'For Adventurers', href: '/gifts/experience-gifts-for-couples', icon: Compass, color: 'bg-amber-100 text-amber-600' },
  { title: 'For Luxury Lovers', href: '/gifts/luxury-romantic-gifts', icon: Sparkles, color: 'bg-purple-100 text-purple-600' },
  { title: 'For Minimalists', href: '/gifts/soulmate-gifts', icon: Star, color: 'bg-sky-100 text-sky-600' },
  { title: 'For Sentimental', href: '/gifts/personalized-romantic-gifts', icon: BookOpen, color: 'bg-teal-100 text-teal-600' },
  { title: 'New Relationship', href: '/gifts/gifts-for-girlfriend', icon: Zap, color: 'bg-pink-100 text-pink-600' },
  { title: '6 Month Gifts', href: '/gifts/anniversary-gifts', icon: Heart, color: 'bg-red-100 text-red-600' },
  { title: '1 Year Gifts', href: '/gifts/anniversary-gifts', icon: Star, color: 'bg-yellow-100 text-yellow-600' },
  { title: 'Long Term Gifts', href: '/gifts/soulmate-gifts', icon: Globe, color: 'bg-indigo-100 text-indigo-600' },
  { title: 'Engagement Gifts', href: '/gifts/proposal-gifts', icon: Sparkles, color: 'bg-fuchsia-100 text-fuchsia-600' },
  { title: 'Gifts For Her 20s', href: '/gifts/gifts-for-girlfriend', icon: Music, color: 'bg-violet-100 text-violet-600' },
  { title: 'Gifts For Her 30s', href: '/gifts/luxury-romantic-gifts', icon: Camera, color: 'bg-cyan-100 text-cyan-600' },
  { title: 'Gifts For Her 40s', href: '/gifts/personalized-romantic-gifts', icon: Palette, color: 'bg-orange-100 text-orange-600' },
  { title: 'Gifts For Her 50s+', href: '/gifts/soulmate-gifts', icon: Coffee, color: 'bg-emerald-100 text-emerald-600' },
  { title: 'Gifts For Doctors', href: '/gifts/personalized-romantic-gifts', icon: Heart, color: 'bg-blue-100 text-blue-600' },
  { title: 'Gifts For Teachers', href: '/gifts/under-2000', icon: BookOpen, color: 'bg-lime-100 text-lime-600' },
  { title: 'Gifts For Engineers', href: '/gifts/gifts-for-boyfriend', icon: Zap, color: 'bg-gray-100 text-gray-600' },
  { title: 'Gifts For Entrepreneurs', href: '/gifts/luxury-romantic-gifts', icon: Globe, color: 'bg-amber-100 text-amber-600' },
]

export default function SEOGrid() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Guides</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Find Your Perfect Match</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">Gifts curated by personality, relationship stage, age, and profession.</p>
        </div>

        {/* Pinterest-style tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((item, i) => {
            const Icon = item.icon
            return (
              <Link
                key={i}
                href={item.href}
                className="group flex flex-col items-center gap-3 rounded-2xl bg-white border border-gray-100 p-4 sm:p-5 shadow-sm hover:shadow-lg hover:border-pink-200 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`h-10 w-10 rounded-xl ${item.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-pink-600 transition-colors text-center leading-tight">
                  {item.title}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}